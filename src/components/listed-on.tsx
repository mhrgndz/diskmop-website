import { useTranslations } from "next-intl";

/**
 * Ürünün listelendiği dizinlerin resmi rozetleri (yalnız ana sayfada, alt bilginin üstünde).
 * Görsel adresleri dizinlerin verdiği embed kodundan BİREBİR alınır: LaunchNest ve LaunchBuff
 * ücretsiz listeyi ancak sayfada kendi rozet görselini ve nofollow OLMAYAN bağlantıyı görünce
 * yayınlar — bu yüzden bu bağlantılara rel="nofollow/sponsored/ugc" EKLEME, görseli de kendi
 * sunucumuza taşıma. Görseller sayfanın en altında olduğu için lazy yüklenir.
 * Yeni dizin onaylanınca (Uptodown, AlternativeTo) buraya eklenir.
 */
const BADGES = [
  {
    name: "SaaSHub",
    href: "https://www.saashub.com/disk-mop?utm_source=badge&utm_campaign=badge&utm_content=disk-mop&badge_variant=color&badge_kind=approved",
    src: "https://cdn-b.saashub.com/img/badges/approved-color.png?v=1",
    alt: "Disk Mop badge",
    width: 150,
    height: 50,
  },
  {
    name: "LaunchNest",
    href: "https://launchnest.io/p/diskmop",
    src: "https://launchnest.io/badge/diskmop.svg?variant=listed&theme=light",
    alt: "DiskMop on LaunchNest",
    width: 220,
    height: 56,
  },
  {
    name: "LaunchBuff",
    href: "https://launchbuff.com/products/diskmop-itm08e",
    src: "https://launchbuff.com/badge-featured-light.svg",
    alt: "Featured on LaunchBuff",
    width: 256,
    height: 80,
  },
  {
    name: "PeerPush",
    href: "https://peerpush.com/p/diskmop",
    src: "https://peerpush.com/p/diskmop/badge.png",
    alt: "DiskMop on PeerPush",
    width: 230,
    height: 65,
  },
  {
    name: "Uneed",
    href: "https://www.uneed.best/tool/diskmop",
    src: "https://www.uneed.best/EMBED3.png",
    alt: "DiskMop on Uneed",
    width: 223,
    height: 58,
  },
] as const;

export function ListedOn() {
  const t = useTranslations("listedOn");
  return (
    <section
      aria-labelledby="listed-on-title"
      className="mx-auto mt-16 max-w-7xl px-4 pb-12 sm:px-6 lg:px-8"
    >
      <h2
        id="listed-on-title"
        className="text-center text-sm font-semibold uppercase tracking-[0.08em] text-gray-500"
      >
        {t("title")}
      </h2>
      <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
        {BADGES.map((badge) => (
          <li key={badge.name}>
            <a
              href={badge.href}
              target="_blank"
              rel="noopener"
              title={badge.name}
              className="block opacity-90 transition-opacity hover:opacity-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- dizinler kendi görsel adreslerini doğruluyor */}
              <img
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                loading="lazy"
                decoding="async"
                className="h-12 w-auto"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
