import { useTranslations } from "next-intl";

/**
 * Ürünün listelendiği dizinlerin resmi rozetleri (yalnız ana sayfada, alt bilginin üstünde).
 * Görsel adresleri dizinlerin verdiği embed kodundan BİREBİR alınır: LaunchNest ve LaunchBuff
 * ücretsiz listeyi ancak sayfada kendi rozet görselini ve nofollow OLMAYAN bağlantıyı görünce
 * yayınlar — bu yüzden bu bağlantılara rel="nofollow/sponsored/ugc" EKLEME, görseli de kendi
 * sunucumuza taşıma. Görseller sayfanın en altında olduğu için lazy yüklenir.
 * Yeni dizin onaylanınca (Uptodown) buraya eklenir.
 */
const BADGES = [
  {
    name: "Product Hunt",
    href: "https://www.producthunt.com/products/disk-mop?embed=true&utm_source=badge-follow&utm_medium=badge&utm_campaign=badge-disk-mop",
    src: "https://api.producthunt.com/widgets/embed-image/v1/follow.svg?product_id=1227868&theme=light",
    alt: "Disk Mop on Product Hunt",
    width: 250,
    height: 54,
  },
  {
    name: "AlternativeTo",
    href: "https://alternativeto.net/software/disk-mop/about/?utm_source=badge&utm_medium=referral",
    src: "https://alternativeto.net/static/badges/badge-compact-color.svg",
    alt: "Disk Mop | AlternativeTo",
    width: 244,
    height: 79,
  },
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
  {
    // Ücretsiz liste ancak bu rozet sitede görülünce yayına girer (haftalık denetim).
    name: "Software Index",
    href: "https://softwareindex.org/software/disk-mop",
    src: "https://softwareindex.org/badges/disk-mop/listed.svg",
    alt: "Software Index",
    width: 220,
    height: 64,
  },
  {
    name: "NxGn Tools",
    href: "https://www.nxgntools.com/tools/disk-mop?utm_source=disk-mop",
    src: "https://www.nxgntools.com/api/embed/disk-mop?type=FIND_US_ON",
    alt: "Find us on NxGn Tools",
    width: 260,
    height: 48,
  },
  // Aşağıdaki beş ücretsiz liste rozet sitede durdukça yayında kalır (dizinler düzenli denetler).
  {
    name: "NativeShelf",
    href: "https://nativeshelf.com?ref=badge",
    src: "https://nativeshelf.com/badge/cobalt.png?v=7",
    alt: "Featured on NativeShelf.com",
    width: 232,
    height: 68,
  },
  {
    name: "Mac App Index",
    href: "https://macappindex.com/apps/disk-mop?ref=badge",
    src: "https://macappindex.com/apps/disk-mop/badge.svg?theme=light&height=40",
    alt: "Disk Mop on Mac App Index",
    width: 160,
    height: 40,
  },
  {
    name: "TryMacApps",
    href: "https://www.trymacapps.com",
    src: "https://www.trymacapps.com/badge.png",
    alt: "Featured on TryMacApps",
    width: 200,
    height: 67,
  },
  {
    name: "Findly.tools",
    href: "https://findly.tools/disk-mop?utm_source=disk-mop&utm_medium=badge",
    src: "https://findly.tools/badges/findly-tools-badge-light.svg",
    alt: "Featured on Findly.tools",
    width: 175,
    height: 55,
  },
  {
    name: "Startup Fame",
    href: "https://startupfa.me/s/disk-mop?utm_source=diskmop.com",
    src: "https://startupfa.me/badge?t=classic&theme=default",
    alt: "Disk Mop - Featured on Startup Fame",
    width: 171,
    height: 54,
  },
  {
    name: "OpenHunts",
    href: "https://openhunts.com",
    src: "https://cdn.openhunts.com/badges/club.webp",
    alt: "OpenHunts Club Member",
    width: 195,
    height: 42,
  },
  {
    name: "DodoLaunch",
    href: "https://dodolaunch.com/p/disk-mop?ref=badge",
    src: "https://dodolaunch.com/badge/disk-mop?theme=light",
    alt: "Disk Mop on DodoLaunch",
    width: 200,
    height: 54,
  },
  {
    name: "ScrollLaunch",
    href: "https://www.scrolllaunch.com/products/disk-mop?ref=badge",
    src: "https://www.scrolllaunch.com/api/badge/disk-mop?variant=launched&theme=light",
    alt: "Disk Mop - Featured on ScrollLaunch",
    width: 188,
    height: 48,
  },
  {
    name: "TinyShelf",
    href: "https://www.tinyshelf.co/?ref=diskmop.com",
    src: "https://www.tinyshelf.co/badge/tinyshelf-badge-light-5ca4026a.svg",
    alt: "Featured on TinyShelf",
    width: 216,
    height: 64,
  },
  {
    // Rozet sitede durursa MacBase bağlantısı takip edilir (dofollow) ve sayfada onay işareti çıkar.
    name: "MacBase",
    href: "https://macbase.app/apps/disk-mop?ref=badge",
    src: "https://macbase.app/badge/featured-on-macbase.svg",
    alt: "Disk Mop is featured on MacBase",
    width: 169,
    height: 54,
  },
  {
    name: "Dockyard",
    href: "https://favtray.com/mac-apps/app/view#disk-mop",
    src: "https://favtray.com/badges/dockyard-listed-light.svg",
    alt: "Listed on Dockyard",
    width: 200,
    height: 54,
  },
  {
    // Rozet sitede durdukça Evershipped listesi doğrudan siteye bağlanır.
    name: "Evershipped",
    href: "https://evershipped.com/p/disk-mop?utm_source=evershipped_badge&utm_medium=badge&utm_campaign=light",
    src: "https://evershipped.com/badge/disk-mop.svg?variant=compact&theme=light",
    alt: "Disk Mop on Evershipped",
    width: 228,
    height: 48,
  },
  {
    // Ücretsiz lansman ancak bu rozet sitede görülünce açılır.
    name: "What's New Today",
    href: "https://whatisnew.today/p/disk-mop?ref=badge",
    src: "https://whatisnew.today/badge/disk-mop.svg?theme=light",
    alt: "Disk Mop on What’s New Today",
    width: 172,
    height: 40,
  },
  {
    // Ücretsiz editör kuyruğu ancak bu rozet sitede görülünce açılır.
    name: "SaaSCity",
    href: "https://saascity.io",
    src: "https://saascity.io/badges/featured-light.svg",
    alt: "Featured on SaaSCity",
    width: 150,
    height: 54,
  },
  {
    // Ücretsiz lansmanın şartı: rozet ana sayfada dursun.
    name: "Fazier",
    href: "https://fazier.com",
    src: "https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light",
    alt: "Launched on Fazier",
    width: 105,
    height: 54,
  },
] as const;

/** Markanın kendi kanal ve blogları; ad markadır, çevrilmez. */
const CHANNELS = [
  { name: "YouTube", href: "https://www.youtube.com/@diskmopapp" },
  { name: "Medium", href: "https://medium.com/@diskmopdev" },
  { name: "Substack", href: "https://diskmop.substack.com/" },
  { name: "Hashnode", href: "https://diskmop.hashnode.dev/" },
  { name: "Blogger", href: "https://diskmop-rehber.blogspot.com/" },
  { name: "WordPress", href: "https://diskmopblog.wordpress.com/" },
  { name: "Tumblr", href: "https://www.tumblr.com/diskmop" },
  { name: "Beehiiv", href: "https://diskmop.beehiiv.com/" },
  { name: "Kit", href: "https://disk-mop.kit.com/" },
  { name: "Buttondown", href: "https://buttondown.com/diskmop" },
  { name: "Mastodon", href: "https://mastodon.social/@diskmop" },
  { name: "Bluesky", href: "https://bsky.app/profile/diskmop.com" },
] as const;

export function ListedOn() {
  const t = useTranslations("listedOn");
  return (
    <section
      aria-labelledby="listed-on-title"
      className="mx-auto mt-12 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"
    >
      <h2
        id="listed-on-title"
        className="text-center text-sm font-semibold uppercase tracking-[0.08em] text-gray-500"
      >
        {t("title")}
      </h2>
      <ul className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-x-5 gap-y-3">
        {BADGES.map((badge) => (
          <li key={badge.name}>
            <a
              href={badge.href}
              target="_blank"
              rel="noopener"
              title={badge.name}
              className="block opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 focus-visible:opacity-100 focus-visible:grayscale-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- dizinler kendi görsel adreslerini doğruluyor */}
              <img
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                loading="lazy"
                decoding="async"
                className="h-7 w-auto"
              />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-gray-500">
        <span className="font-semibold">{t("follow")}</span>
        {CHANNELS.map((channel) => (
          <a
            key={channel.name}
            href={channel.href}
            target="_blank"
            // "me": Mastodon profildeki site bağlantısını bu karşılıklı bağlantıyla doğrular.
            rel="me noopener"
            className="underline-offset-4 transition-colors hover:text-brand-600 hover:underline"
          >
            {channel.name}
          </a>
        ))}
      </p>
    </section>
  );
}
