// Uygulama ekran görüntüleri, uydurma "Alex" bilgisayarının demo verisiyle alınır (gerçek dosya adı görünmez).
// Uygulamanın ekranı değişince yeniden çekilir.
// - Windows: public/screenshots/<dil>/<ekran>.webp (8 dil × 11 ekran, 1076×759)
// - macOS:   public/screenshots/mac/<dil>/<ekran>.webp (18 dil × 13 ekran, 1614×1138; Mac 1.1.22)
// APP_SHOT_W/H yalnız en-boy oranıdır; iki platformda aynıdır.

import { LOCALES } from "@/lib/locales";

export const APP_SHOT_W = 1076;
export const APP_SHOT_H = 759;

export type AppShot =
  | "overview"
  | "clean"
  | "appdata"
  | "large-files"
  | "duplicates"
  | "empty-folders"
  | "disk-map"
  | "windows"
  | "health"
  | "privacy"
  | "settings"
  // yalnız macOS uygulamasında
  | "applications"
  | "ai-developer";

export type ShotPlatform = "windows" | "mac";

/** Windows çekimi olan diller; sitenin diğer dilleri (varsa) İngilizce görüntüye düşer. */
const SHOT_LOCALES = ["en", "tr", "de", "fr", "es", "it", "pt", "ja"];

const MAC_ONLY_SHOTS: AppShot[] = ["applications", "ai-developer"];

export const appShotSrc = (
  shot: AppShot,
  locale: string,
  platform: ShotPlatform = "windows",
) =>
  platform === "mac" || MAC_ONLY_SHOTS.includes(shot)
    ? `/screenshots/mac/${(LOCALES as readonly string[]).includes(locale) ? locale : "en"}/${shot}.webp`
    : `/screenshots/${SHOT_LOCALES.includes(locale) ? locale : "en"}/${shot}.webp`;

/**
 * Eski sekme/özellik kimlikleri (blog eşlemesi ve ürün vitrini) → uygulamadaki en yakın ekran.
 * Yeni uygulamanın 8 sayfası var; eski uygulamadaki bazı ekranlar (RAM, DNS, hizmetler…) yok,
 * onlar en yakın gerçek ekranı gösterir.
 */
const SHOT_FOR_FEATURE: Record<string, AppShot> = {
  overview: "overview",
  "disk-analysis": "disk-map",
  "disk-treemap": "disk-map",
  "large-files": "large-files",
  duplicates: "duplicates",
  "visual-duplicates": "duplicates",
  "empty-folders": "empty-folders",
  cache: "clean",
  downloads: "clean",
  "recycle-bin": "clean",
  "speed-up": "clean",
  appdata: "appdata",
  "uninstall-leftovers": "appdata",
  "unused-apps": "appdata",
  browser: "privacy",
  "privacy-report": "privacy",
  "file-shredder": "privacy",
  startup: "health",
  "disk-health": "health",
  "ram-cleaner": "health",
  "dns-cache": "health",
  "boot-speed": "health",
  "service-manager": "windows",
  applications: "applications",
  "ai-developer": "ai-developer",
  "mac-space": "windows",
};

export const shotForFeature = (featureId: string): AppShot =>
  SHOT_FOR_FEATURE[featureId] ?? "overview";
