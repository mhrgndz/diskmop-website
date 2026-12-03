import { cookies } from "next/headers";
import { ApiError, apiCall, clientAddressFrom } from "@/lib/api";
import { gaIdentityFromCookies } from "@/lib/ga-identity";
import { localeHref } from "@/lib/locale-path";
import { POSTHOG_HOST, POSTHOG_KEY } from "@/lib/posthog";
import { SESSION_COOKIE, SIGNED_IN_COOKIE } from "@/lib/session";

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const locale = url.searchParams.get("lang") || "en";
  const quantity = Math.min(
    10,
    Math.max(
      1,
      Number.parseInt(url.searchParams.get("quantity") || "1", 10) || 1,
    ),
  );
  const client = url.searchParams.get("client") === "app" ? "app" : "web";
  // Uygulamanın cihaz kimliği (kullanım verisi açıkken eklenir): PostHog satın almayı o cihaza bağlar
  const rawDevice = url.searchParams.get("device") || "";
  const deviceId = /^[A-Za-z0-9-]{8,64}$/.test(rawDevice) ? rawDevice : undefined;

  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  // Tarayıcı olmayan istemciler (arama motoru, yapay zekâ ve izleme botları) her dilin /buy?lang=xx bağlantısını
  // gezer: 12-03'te "buy_page_opened web" günde 24-33'tü ve dillere neredeyse eşit dağılıyordu (4-4-4…), yani
  // gerçek satın alma niyeti değil tarayıcı trafiğiydi. Botlar yönlendirilir ama ölçüme girmez.
  const bot = isBotRequest(request);
  // /buy bir yönlendirme: tarayıcıda sayfa açılmadığı için olay sunucudan gider (beklenmez)
  if (!bot) {
    void capturePosthogServer("buy_page_opened", deviceId, {
      client,
      lang: locale,
      signed_in: Boolean(token),
      quantity,
      from_path: referrerPath(request),
    });
  }
  const back = `/buy?${url.searchParams.toString()}`;
  const toLogin = () =>
    redirectTo(
      `${localeHref(locale, "/login")}?next=${encodeURIComponent(back)}`,
    );

  if (!token) {
    // Oturum şartı yok: giriş yapmayan ziyaretçi doğrudan Polar ödeme sayfasına gider
    // (hesapsız alımı webhook zaten karşılıyor; e-postayı Polar sayfasında girer).
    return redirectTo(await publicCheckoutUrl(request, locale, deviceId, bot));
  }

  // GA4 purchase olayı (API webhook'u yollar) bu ziyaretçinin oturumuna bağlansın
  const ga = gaIdentityFromCookies(store.getAll());

  try {
    const checkout = await apiCall<{ url: string }>("/account/checkout", {
      method: "POST",
      token,
      body: {
        quantity,
        client,
        locale,
        ga_client_id: ga.clientId,
        ga_session_id: ga.sessionId,
        device_id: deviceId,
      },
      clientIp: clientAddressFrom(request.headers),
      userAgent: request.headers.get("user-agent") || undefined,
    });
    return redirectTo(checkout.url);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      store.delete(SESSION_COOKIE);
      store.delete(SIGNED_IN_COOKIE);
      return toLogin();
    }
    // Hata durumunda ana sayfadaki fiyat bölümüne dön
    return redirectTo(localeHref(locale, "/#pricing"));
  }
}

const BOT_USER_AGENT =
  /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime|monitor|python|curl|wget|java\/|go-http|axios|node-fetch|okhttp|libwww|facebookexternalhit|embedly|ahrefs|semrush|mj12|dataforseo|petalbot|bytespider/i;

/** Tarayıcı olmayan istemci: kullanıcı aracısı yok ya da bilinen bir bot/araç adı taşıyor. */
function isBotRequest(request: Request): boolean {
  const agent = request.headers.get("user-agent") || "";
  return agent === "" || BOT_USER_AGENT.test(agent);
}

/** Satın al düğmesine hangi sayfadan basıldı: yalnız kendi sitemizden gelen yönlendirmenin yolu (sorgu ve kişi bilgisi yok). */
function referrerPath(request: Request): string | undefined {
  const referer = request.headers.get("referer");
  if (!referer) return undefined;
  try {
    const from = new URL(referer);
    const self = new URL(request.url);
    if (from.host !== self.host) return "external";
    return from.pathname.slice(0, 80);
  } catch {
    return undefined;
  }
}

const POLAR_LOCALES =["en", "tr", "de", "fr", "es", "it", "pt", "ja", "ko", "pl"];
const FALLBACK_CHECKOUT =
  "https://buy.polar.sh/polar_cl_wou91uXU3RSe6IFmESbfYGBKDyReZ3ZsK7k2r31u2Fq";

/** Ülkenin parasıyla Polar ödeme bağlantısı (API fiyatından); API yanıt vermezse sabit bağlantı. */
async function publicCheckoutUrl(
  request: Request,
  locale: string,
  deviceId: string | undefined,
  bot: boolean,
): Promise<string> {
  let base = FALLBACK_CHECKOUT;
  let source = "fallback";
  try {
    const pricing = await apiCall<{ checkoutUrl?: string }>("/pricing", {
      clientIp: clientAddressFrom(request.headers),
      userAgent: request.headers.get("user-agent") || undefined,
    });
    if (pricing.checkoutUrl?.startsWith("https://")) {
      base = pricing.checkoutUrl;
      source = "api";
    }
  } catch {
    // API yok → sabit bağlantı; ödeme asla bu yüzden engellenmez
  }
  const query: string[] = [];
  if (POLAR_LOCALES.includes(locale)) query.push(`locale=${locale}`);
  if (deviceId) query.push(`reference_id=${deviceId}`);
  if (!bot) {
    void capturePosthogServer("buy_redirect_polar", deviceId, { lang: locale, source });
  }
  return query.length ? `${base}${base.includes("?") ? "&" : "?"}${query.join("&")}` : base;
}

/** Uygulama cihazından geldiyse o cihazın kişisine, yoksa tek seferlik anonim kimliğe yazılır. */
async function capturePosthogServer(
  event: string,
  deviceId: string | undefined,
  properties: Record<string, unknown>,
): Promise<void> {
  try {
    await fetch(`${POSTHOG_HOST}/capture/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: POSTHOG_KEY,
        event,
        distinct_id: deviceId ?? `buy-${crypto.randomUUID()}`,
        properties: {
          ...properties,
          matched_device: Boolean(deviceId),
          $lib: "web-server",
          ...(deviceId ? {} : { $process_person_profile: false }),
        },
      }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // ölçüm satın almayı asla bozmaz
  }
}

function redirectTo(location: string): Response {
  return new Response(null, {
    status: 303,
    headers: { Location: location, "Cache-Control": "no-store" },
  });
}
