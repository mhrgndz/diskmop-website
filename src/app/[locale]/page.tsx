import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { AppOverview } from "@/components/app-overview";
import { PlatformSelector } from "@/components/platform-selector";
import { FeaturesGrid } from "@/components/features-grid";
import { HowItWorks } from "@/components/how-it-works";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/faq";
import { FinalCTA } from "@/components/final-cta";
import { ListedOn } from "@/components/listed-on";
import { Footer } from "@/components/footer";
import { CookieBanner } from "@/components/cookie-banner";
import { FloatingSupport } from "@/components/floating-support";
import { LOCALES } from "@/lib/locales";
import { SITE_URL, alternatesFor, localeUrl, socialFor } from "@/lib/seo";
import {
  FIRST_RELEASE_DATE,
  RELEASE_NOTES_URL,
  STORE_URLS,
} from "@/lib/app-version";
import {
  VERSIONS_REVALIDATE_SECONDS,
  getLiveVersions,
  type LiveVersions,
} from "@/lib/live-versions";

// Sürümler canlı kaynaktan okunuyor (src/lib/live-versions.ts); sayfa saatlik yeniden üretilir.
export const revalidate = VERSIONS_REVALIDATE_SECONDS;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const title = t("title");
  const description = t("description");

  return {
    title,
    description,
    keywords: t.raw("keywords") as string[],
    alternates: alternatesFor(locale),
    ...socialFor({ locale, title, description: t("ogDescription") }),
  };
}

/**
 * Ana sayfanın yapısal verisi. Tek bir @graph olarak yayınlanır ki varlıklar
 * (kuruluş / site / uygulama) birbirine @id ile bağlansın — arama motorları ve
 * LLM'ler için dağınık üç ayrı bloktan daha okunaklı.
 *
 * NOT: Buradan bilerek ÇIKARILAN şey aggregateRating'dir. Eskiden 4.8 / 10.000
 * oy yazıyordu; bu sayının arkasında sayfada görünen gerçek bir değerlendirme
 * yok. Google'ın yapısal veri politikası uydurma puanı yasaklar ve yaptırımı
 * TÜM zengin sonuçların kaybı olabilir.
 */
async function buildJsonLd(locale: string, versions: LiveVersions) {
  const tFaq = await getTranslations({ locale, namespace: "faq" });
  const tMeta = await getTranslations({ locale, namespace: "meta" });
  const sss = tFaq.raw("items") as Array<{ question: string; answer: string }>;

  const kurulusId = `${SITE_URL}/#organization`;
  const uygulamaId = `${SITE_URL}/#app`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": kurulusId,
        name: "Disk Mop",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/icon.png`,
          width: 512,
          height: 512,
        },
        // sameAs, markayı arama motorları ve LLM'ler için tek bir varlığa bağlar.
        // Yalnız var olduğu doğrulanmış hesaplar: Instagram 2026-09-04'te
        // "Disk Mop (@diskmop)" olarak teyit edildi.
        sameAs: [
          "https://www.instagram.com/diskmop/",
          "https://twitter.com/diskmop",
          // Tanıtım kampanyası (2026-12-20): markanın kendi hesapları ve dizin sayfaları.
          "https://www.youtube.com/@diskmopapp",
          "https://www.producthunt.com/products/disk-mop",
          "https://alternativeto.net/software/disk-mop/about/",
          "https://www.saashub.com/disk-mop",
          "https://softwareindex.org/software/disk-mop",
          "https://www.nxgntools.com/tools/disk-mop",
          "https://macappindex.com/apps/disk-mop",
          "https://startupfa.me/s/disk-mop",
          "https://indie-apps.com/apps/disk-mop-storage-cleaner-346012",
          "https://medium.com/@diskmopdev",
          "https://diskmop.substack.com/",
          "https://diskmop.hashnode.dev/",
          "https://www.tumblr.com/diskmop",
          "https://diskmop.beehiiv.com/",
          "https://disk-mop.kit.com/",
          "https://buttondown.com/diskmop",
          STORE_URLS.android,
          STORE_URLS.ios,
        ],
        parentOrganization: {
          "@type": "Organization",
          name: "Lova Software",
          url: "https://lovasoftware.com/",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "support@diskmop.com",
          availableLanguage: [...LOCALES],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Disk Mop",
        publisher: { "@id": kurulusId },
        inLanguage: locale,
      },
      {
        "@type": "SoftwareApplication",
        "@id": uygulamaId,
        name: "Disk Mop",
        url: localeUrl(locale),
        description: tMeta("description"),
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "Disk Cleaner",
        // iPhone uygulaması BİLEREK burada yok: ayrı bir ürün (fotoğraf/video
        // temizleyici) ve ayrı fiyat (4,99 $ uygulama içi); bu düğümdeki teklif
        // 19,90 $'lık masaüstü lisansıdır. App Store bağlantısı Organization.sameAs'te.
        operatingSystem: "Windows 10, Windows 11, macOS 12+, Android 8.0+",
        // Olgunluk sinyalleri: ilk sürüm tarihi, güncel sürüm ve sürüm notları.
        // Bunlar olmadan LLM'ler ürünü "yeni çıkmış / ilk sürüm" sanıyordu.
        softwareVersion: versions.windows,
        datePublished: FIRST_RELEASE_DATE,
        dateModified: versions.releaseDate,
        releaseNotes: RELEASE_NOTES_URL,
        image: `${SITE_URL}/brand/icon.png`,
        screenshot: `${SITE_URL}/brand/app-overview.png`,
        downloadUrl: "https://api.diskmop.com/download/windows",
        installUrl: `${localeUrl(locale)}#platforms`,
        publisher: { "@id": kurulusId },
        offers: {
          "@type": "Offer",
          price: "19.90",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          url: `${localeUrl(locale)}#pricing`,
          category: "Lifetime license",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${localeUrl(locale)}#faq`,
        inLanguage: locale,
        mainEntity: sss.map((s) => ({
          "@type": "Question",
          name: s.question,
          acceptedAnswer: { "@type": "Answer", text: s.answer },
        })),
      },
    ],
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const versions = await getLiveVersions();
  const jsonLd = await buildJsonLd(locale, versions);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main>
        <Hero versions={versions} />
        <AppOverview />
        <FeaturesGrid />
        <HowItWorks />
        <PlatformSelector versions={versions} />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <ListedOn />
      </main>
      <Footer />
      <CookieBanner />
      <FloatingSupport />
    </>
  );
}
