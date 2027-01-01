import { Fragment } from "react";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  getArticle,
  articles,
  articleLocales,
  articlesIn,
} from "@/content/articles";
import { AvailableLocales } from "@/components/available-locales";
import { getRelatedArticles, getPlatformForSlug, isMacAndWindowsArticle } from "@/lib/related-articles";
import { FormattedText } from "@/components/formatted-text";
import { localeHref } from "@/lib/locale-path";
import { alternatesFor, socialFor } from "@/lib/seo";
import { BlogCtaCard } from "@/components/blog-cta-card";
import { BlogStickyBar } from "@/components/blog-sticky-bar";
import { IphoneCompanionCard } from "@/components/iphone-companion-card";
import { BlogScreenshotShowcase } from "@/components/blog-screenshot-showcase";
import { TableOfContents, type TocItem } from "@/components/table-of-contents";
import { BlogEeatBadge } from "@/components/blog-eeat-badge";
import { BlogShareButtons } from "@/components/blog-share-buttons";
import {
  Check,
  X,
  Clock,
  Calendar,
  ChevronRight,
  ArrowRight,
  Download,
  ListChecks,
  HelpCircle,
} from "lucide-react";

// Karsilastirma tablosu hucresi: duz string dile bagimsizdir ('✓', '✗'),
// Record ise dil basina metindir. Eksik dilde EN'e duser.
function localizedCell(
  value: import("@/content/types").LocalizedText,
  locale: string,
): string {
  if (typeof value === "string") return value;
  return value[locale] || value["en"] || "";
}

export function generateStaticParams() {
  return articles.flatMap((article) =>
    articleLocales(article).map((locale) => ({ locale, slug: article.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = getArticle(slug);
  if (!article || !article.content[locale]) return { title: "Not Found" };

  const content = article.content[locale];
  const title = `${content.title} | Disk Mop Blog`;
  const description = content.metaDescription;

  return {
    title,
    description,
    alternates: alternatesFor(locale, `/blog/${slug}`, articleLocales(article)),
    ...socialFor({
      locale,
      path: `/blog/${slug}`,
      title,
      description,
      type: "article",
    }),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = getArticle(slug);
  if (!article || !article.content[locale]) notFound();

  const content = article.content[locale];
  const t = await getTranslations({ locale, namespace: "blog" });

  const related = getRelatedArticles(article, articlesIn(locale), 3);
  const platform = getPlatformForSlug(slug);
  // undefined = düğme ve görsel ziyaretçinin sistemine göre seçilir.
  const ctaPlatform = isMacAndWindowsArticle(slug) ? undefined : platform;

  const tocItems: TocItem[] = [];
  if (content.keyTakeaways && content.keyTakeaways.length > 0) {
    tocItems.push({ id: "key-takeaways", title: t("keyTakeaways") });
  }
  if (article.comparison && article.comparison.length > 0) {
    tocItems.push({ id: "comparison-table", title: t("comparisonTable") });
  }
  if ("diskmopPros" in content) {
    tocItems.push({
      id: "pros-and-cons",
      title: `${t("pros")} & ${t("cons")}`,
    });
  }
  if (content.dataTable && content.dataTable.rows.length > 0) {
    tocItems.push({
      id: "data-table",
      title: content.dataTable.caption || t("feature"),
    });
  }
  content.sections.forEach((section, idx) => {
    tocItems.push({ id: `section-${idx + 1}`, title: section.title });
  });
  if (content.faq && content.faq.length > 0) {
    tocItems.push({ id: "faq", title: t("faq") });
  }
  tocItems.push({ id: "verdict", title: t("verdict") });

  const baseUrl = "https://diskmop.com";
  const articleUrl = `${baseUrl}${locale === "en" ? "" : `/${locale}`}/blog/${slug}`;

  // Sayfa yalnız içeriği gerçekten yazılı olan dillerde üretilir (bkz. articleLocales).
  const contentLanguage = locale;

  // AI arama motorlari (AI Overviews, ChatGPT, Perplexity) sayfayi parca parca
  // alintilar; her parcayi ayri bir schema.org dugumu olarak yayinliyoruz.
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Article",
      "@id": `${articleUrl}#article`,
      headline: content.title,
      description: content.metaDescription,
      datePublished: article.date,
      dateModified: article.updated || article.date,
      inLanguage: contentLanguage,
      image: `${baseUrl}/brand/icon.png`,
      author: { "@type": "Organization", name: "Disk Mop", url: baseUrl },
      publisher: {
        "@type": "Organization",
        name: "Disk Mop",
        logo: { "@type": "ImageObject", url: `${baseUrl}/brand/icon.png` },
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${articleUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Disk Mop",
          item: `${baseUrl}${locale === "en" ? "/" : `/${locale}`}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${baseUrl}${locale === "en" ? "" : `/${locale}`}/blog`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: content.title,
          item: articleUrl,
        },
      ],
    },
  ];

  if (content.faq && content.faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${articleUrl}#faq`,
      mainEntity: content.faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    });
  }

  if (content.howTo && content.howTo.steps.length > 0) {
    graph.push({
      "@type": "HowTo",
      "@id": `${articleUrl}#howto`,
      name: content.howTo.name,
      ...(content.howTo.totalTime
        ? { totalTime: content.howTo.totalTime }
        : {}),
      step: content.howTo.steps.map((step, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }

  const jsonLd = { "@context": "https://schema.org", "@graph": graph };

  return (
    <AvailableLocales locales={articleLocales(article)}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main className="pt-24 pb-16">
        {/* Breadcrumb */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link
              href={localeHref(locale, "/")}
              className="hover:text-foreground transition-colors"
            >
              Disk Mop
            </Link>
            <ChevronRight className="rtl:rotate-180 h-4 w-4" />
            <Link
              href={localeHref(locale, "/blog")}
              className="hover:text-foreground transition-colors"
            >
              Blog
            </Link>
            <ChevronRight className="rtl:rotate-180 h-4 w-4" />
            <span className="text-foreground truncate">{content.title}</span>
          </nav>
        </div>

        {/* Article Hero */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {article.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {article.readingTime} {t("readingTime")}
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            {content.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            {content.subtitle}
          </p>

          <BlogEeatBadge
            platform={ctaPlatform ?? "all"}
            updatedDate={article.updated || article.date}
            verifiedSafeLabel={t("verifiedSafe")}
            lastUpdatedLabel={t("lastUpdated")}
          />

          <BlogShareButtons
            title={content.title}
            url={articleUrl}
            shareLabel={t("share")}
            copyLinkLabel={t("copyLink")}
            linkCopiedLabel={t("linkCopied")}
          />
        </section>

        {/* Intro */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          {content.intro.map((p, i) => (
            <p
              key={i}
              className="text-muted-foreground leading-relaxed mb-4 text-lg"
            >
              <FormattedText text={p} locale={locale} />
            </p>
          ))}
        </section>

        {/* Table of Contents */}
        {tocItems.length > 0 && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
            <TableOfContents items={tocItems} title={t("tableOfContents")} />
          </div>
        )}

        {/* Key takeaways — kendi kendine yeten, alintilanabilir cevap cumleleri */}
        {content.keyTakeaways && content.keyTakeaways.length > 0 && (
          <section
            id="key-takeaways"
            className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          >
            <div className="rounded-xl border border-border bg-card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-foreground mb-4">
                <ListChecks className="h-5 w-5 text-brand-600 dark:text-brand-400" />
                {t("keyTakeaways")}
              </h2>
              <ul className="space-y-3">
                {content.keyTakeaways.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-foreground/80 leading-relaxed"
                  >
                    <Check className="h-4 w-4 text-brand-600 dark:text-brand-400 mt-1 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* Inline Smart CTA (Erken Dönüşüm) */}
        <BlogCtaCard
          variant="inline"
          customTitle={content.ctaText}
          customSubtitle={t("inlineCtaSubtitle")}
          articlePlatform={ctaPlatform}
          articleSlug={slug}
        />

        {/* Comparison Table (only for comparison articles) */}
        {article.comparison && article.comparison.length > 0 && (
          <section
            id="comparison-table"
            className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          >
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {t("comparisonTable")}
            </h2>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    <th className="text-left p-4 font-semibold text-foreground">
                      {t("feature")}
                    </th>
                    <th className="text-center p-4 font-semibold text-brand-600 dark:text-brand-400">
                      Disk Mop
                    </th>
                    <th className="text-center p-4 font-semibold text-foreground">
                      {article.competitorName}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {article.comparison.map((row, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}
                    >
                      <td className="p-4 font-medium text-foreground">
                        {row.feature[locale] || row.feature["en"]}
                      </td>
                      <td
                        className={`p-4 text-center ${
                          row.winner === "diskmop"
                            ? "text-green-600 dark:text-green-400 font-semibold"
                            : "text-muted-foreground"
                        }`}
                      >
                        {localizedCell(row.diskmop, locale)}
                      </td>
                      <td
                        className={`p-4 text-center ${
                          row.winner === "competitor"
                            ? "text-green-600 dark:text-green-400 font-semibold"
                            : "text-muted-foreground"
                        }`}
                      >
                        {localizedCell(row.competitor, locale)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Pros & Cons (only for comparison articles) */}
        {"diskmopPros" in content && (
          <section
            id="pros-and-cons"
            className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground">Disk Mop</h3>
                <div className="rounded-xl border border-green-200 dark:border-green-900 bg-green-50/50 dark:bg-green-950/20 p-5">
                  <h4 className="text-sm font-semibold text-green-700 dark:text-green-400 mb-3">
                    {t("pros")}
                  </h4>
                  <ul className="space-y-2">
                    {(
                      content as import("@/content/types").ArticleContent
                    ).diskmopPros.map((pro, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <Check className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 p-5">
                  <h4 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-3">
                    {t("cons")}
                  </h4>
                  <ul className="space-y-2">
                    {(
                      content as import("@/content/types").ArticleContent
                    ).diskmopCons.map((con, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <X className="h-4 w-4 text-red-500 dark:text-red-400 mt-0.5 shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground">
                  {article.competitorName}
                </h3>
                <div className="rounded-xl border border-green-200 dark:border-green-900 bg-green-50/50 dark:bg-green-950/20 p-5">
                  <h4 className="text-sm font-semibold text-green-700 dark:text-green-400 mb-3">
                    {t("pros")}
                  </h4>
                  <ul className="space-y-2">
                    {(
                      content as import("@/content/types").ArticleContent
                    ).competitorPros.map((pro, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <Check className="h-4 w-4 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50/50 dark:bg-red-950/20 p-5">
                  <h4 className="text-sm font-semibold text-red-700 dark:text-red-400 mb-3">
                    {t("cons")}
                  </h4>
                  <ul className="space-y-2">
                    {(
                      content as import("@/content/types").ArticleContent
                    ).competitorCons.map((con, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-foreground"
                      >
                        <X className="h-4 w-4 text-red-500 dark:text-red-400 mt-0.5 shrink-0" />
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Veri tablosu — rehberler icin. Sayfanin ust kismina yakin durur:
            AI alintilarinin yaklasik %44'u sayfanin ilk %30'undan gelir ve
            tablolar en guclu alintilanabilirlik sinyallerinden biridir. */}
        {content.dataTable && content.dataTable.rows.length > 0 && (
          <section
            id="data-table"
            className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          >
            {content.dataTable.caption && (
              <h2 className="text-2xl font-bold text-foreground mb-4">
                {content.dataTable.caption}
              </h2>
            )}
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted/50">
                    {content.dataTable.columns.map((col, i) => (
                      <th
                        key={i}
                        className={`p-4 font-semibold text-foreground ${
                          i === 0 ? "text-left" : "text-center"
                        }`}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {content.dataTable.rows.map((row, i) => (
                    <tr
                      key={i}
                      className={i % 2 === 0 ? "bg-background" : "bg-muted/30"}
                    >
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className={`p-4 ${
                            j === 0
                              ? "font-medium text-foreground"
                              : "text-center text-muted-foreground"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Detailed Sections */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          {content.sections.map((section, i) => (
            <Fragment key={i}>
              <div id={`section-${i + 1}`} className="scroll-mt-24 mb-10">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {section.title}
                </h2>
                {section.content.map((p, j) => (
                  <p
                    key={j}
                    className="text-muted-foreground leading-relaxed mb-4"
                  >
                    <FormattedText text={p} locale={locale} />
                  </p>
                ))}
              </div>

              {/* DiskMop Gercek Arayuz Vitrini (2. bolumden hemen sonra, tek bolum varsa 1.'den sonra) */}
              {((content.sections.length > 1 && i === 1) ||
                (content.sections.length === 1 && i === 0)) && (
                <BlogScreenshotShowcase
                  slug={slug}
                  locale={locale}
                  articlePlatform={ctaPlatform}
                />
              )}
            </Fragment>
          ))}
        </section>

        {/* FAQ — FAQPage JSON-LD ile ayni icerik, AI motorlari icin dogrudan
            alintilanabilir soru-cevap ciftleri */}
        {content.faq && content.faq.length > 0 && (
          <section
            id="faq"
            className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          >
            <h2 className="flex items-center gap-2 text-2xl font-bold text-foreground mb-6">
              <HelpCircle className="h-6 w-6 text-brand-600 dark:text-brand-400" />
              {t("faq")}
            </h2>
            <div className="space-y-4">
              {content.faq.map((item, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="font-semibold text-foreground mb-2">
                    {item.question}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    <FormattedText text={item.answer} locale={locale} />
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Verdict */}
        <section
          id="verdict"
          className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
        >
          <div className="rounded-2xl bg-gradient-to-br from-brand-50 to-brand-100 dark:from-brand-950/30 dark:to-brand-900/20 border border-brand-200 dark:border-brand-800 p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              {t("verdict")}
            </h2>
            {content.verdict.map((p, i) => (
              <p
                key={i}
                className="text-foreground/80 leading-relaxed mb-3 last:mb-0"
              >
                <FormattedText text={p} locale={locale} />
              </p>
            ))}
          </div>
        </section>

        {/* Bottom CTA (Güçlendirilmiş Doğrudan İndirme) */}
        <BlogCtaCard
          variant="bottom"
          customTitle={content.ctaText}
          customSubtitle={t("inlineCtaSubtitle")}
          articlePlatform={ctaPlatform}
          articleSlug={slug}
        />

        {/* iPhone uygulaması köprüsü (Mac makaleleri + iPhone'dan okunan masaüstü makaleleri) */}
        <IphoneCompanionCard articlePlatform={platform} articleSlug={slug} />

        {/* Bottom Share Buttons */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <BlogShareButtons
            title={content.title}
            url={articleUrl}
            shareLabel={t("share")}
            copyLinkLabel={t("copyLink")}
            linkCopiedLabel={t("linkCopied")}
          />
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {t("relatedArticles")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((rel) => {
                const relContent = rel.content[locale];
                return (
                  <Link
                    key={rel.slug}
                    href={localeHref(locale, `/blog/${rel.slug}`)}
                    className="group rounded-xl border border-border bg-card p-5 hover:shadow-md hover:border-brand-300 dark:hover:border-brand-700 transition-all"
                  >
                    <div className="text-xs text-brand-600 dark:text-brand-400 font-medium mb-2">
                      {rel.type === "guide"
                        ? rel.category || "Guide"
                        : `vs ${rel.competitorName}`}
                    </div>
                    <h3 className="font-semibold text-foreground text-sm mb-2 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {relContent.title}
                    </h3>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      {t("readMore")} <ArrowRight className="rtl:rotate-180 h-3 w-3" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </main>
      <BlogStickyBar
        customTitle={content.ctaText}
        articlePlatform={ctaPlatform}
        articleSlug={slug}
      />
      <Footer />
    </AvailableLocales>
  );
}
