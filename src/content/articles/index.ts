import { microsoftPcManager } from "./microsoft-pc-manager";
import { clearWindowsErrorReportingCrashDumps } from "./clear-windows-error-reporting-crash-dumps";
import { clearDiscordTeamsSpotifyCacheWindows } from "./clear-discord-teams-spotify-cache-windows";
import { deliveryOptimizationCacheWindows } from "./delivery-optimization-cache-windows";
import { clearDeveloperCachesWindows } from "./clear-developer-caches-windows";
import { clearThumbnailCacheWindows } from "./clear-thumbnail-cache-windows";
import type { Article } from "../types";
import { LOCALES } from "@/lib/locales";
import { ccleaner } from "./ccleaner";
import { cleanmymac } from "./cleanmymac";
import { bleachbit } from "./bleachbit";
import { wiseDiskCleaner } from "./wise-disk-cleaner";
import { glaryUtilities } from "./glary-utilities";
import { avgTuneup } from "./avg-tuneup";
import { iobit } from "./iobit";
import { treesize } from "./treesize";
import { windirstat } from "./windirstat";
import { daisydisk } from "./daisydisk";
import { avastCleanup } from "./avast-cleanup";
import { windowsDiskCleanup } from "./windows-disk-cleanup";
import { freeDiskSpace } from "./free-disk-space";
import { speedUpComputer } from "./speed-up-computer";
import { slowStartupFix } from "./slow-startup-fix";
import { bestDiskCleaners } from "./best-disk-cleaners";
import { uninstallLeftovers } from "./uninstall-leftovers";
import { cDriveFullForNoReason } from "./c-drive-full-for-no-reason";
import { fix100DiskUsageWindows } from "./fix-100-disk-usage-windows";
import { findDuplicateFilesWindows } from "./find-duplicate-files-windows";
import { wiztree } from "./wiztree";
import { deleteTemporaryFilesWindows } from "./delete-temporary-files-windows";
import { findLargeFilesWindows } from "./find-large-files-windows";
import { clearSystemDataMac } from "./clear-system-data-mac";
import { flushDnsCache } from "./flush-dns-cache";
import { storageSense } from "./storage-sense";
import { cleanUpDownloadsFolder } from "./clean-up-downloads-folder";
import { windowsOldFolder } from "./windows-old-folder";
import { winsxsCleanup } from "./winsxs-cleanup";
import { pagefileHiberfil } from "./pagefile-hiberfil";
import { appdataCleanup } from "./appdata-cleanup";
import { macStartupDiskFull } from "./mac-startup-disk-full";
import { clearCacheWindows11 } from "./clear-cache-windows-11";
import { diskSpaceForGaming } from "./disk-space-for-gaming";
import { autoEmptyRecycleBin } from "./auto-empty-recycle-bin";
import { cleanMyPc } from "./cleanmypc";
import { macKeeper } from "./mackeeper";
import { isItSafeToDeleteWindowsFiles } from "./is-it-safe-to-delete-windows-files";
import { wslDockerDiskSpace } from "./wsl-docker-disk-space";
import { androidStorageFull } from "./android-storage-full";
import { icloudTakingUpMacStorage } from "./icloud-taking-up-mac-storage";
import { driveCapacityLessThanAdvertised } from "./drive-capacity-less-than-advertised";
import { ssdSlowsDownWhenFull } from "./ssd-slows-down-when-full";
import { windowsInstallerFolderCleanup } from "./windows-installer-folder-cleanup";
import { deleteOldUserProfilesWindows } from "./delete-old-user-profiles-windows";
import { windowsSearchIndexSlow } from "./windows-search-index-slow";
import { systemRestorePointsTakingSpace } from "./system-restore-points-taking-space";
import { windowsSlowAfterUpdate } from "./windows-slow-after-update";
import { howMuchFreeDiskSpaceDoINeed } from "./how-much-free-disk-space-do-i-need";
import { onedriveTakingUpSpace } from "./onedrive-taking-up-space";
import { windowsUpdateNotEnoughSpace } from "./windows-update-not-enough-space";
import { ssdHealthCheckWindows } from "./ssd-health-check-windows";
import { macPurgeableSpaceLocalSnapshots } from "./mac-purgeable-space-local-snapshots";
import { iphoneStorageFull } from "./iphone-storage-full";
import { findDuplicateSimilarPhotosIphone } from "./find-duplicate-similar-photos-iphone";
import { reduceVideoSizeIphone } from "./reduce-video-size-iphone";
import { whatsappStorageFullAndroid } from "./whatsapp-storage-full-android";
import { clearCacheAndroid } from "./clear-cache-android";
import { deleteDuplicatePhotosAndroid } from "./delete-duplicate-photos-android";
import { windows1124h2CacheBug } from "./windows-11-24h2-cache-bug";
import { steamShaderCacheCleanup } from "./steam-shader-cache-cleanup";
import { swipeToDeletePhotosIphone } from "./swipe-to-delete-photos-iphone";
import { mergeDuplicateContactsIphone } from "./merge-duplicate-contacts-iphone";
import { hidePhotosIphone } from "./hide-photos-iphone";
import { deleteWhatsappPhotosIphone } from "./delete-whatsapp-photos-iphone";
import { deleteScreenshotsIphone } from "./delete-screenshots-iphone";
import { deleteBlurryPhotosIphone } from "./delete-blurry-photos-iphone";
import { findDuplicateVideosIphone } from "./find-duplicate-videos-iphone";
import { livePhotosStorageIphone } from "./live-photos-storage-iphone";
import { bestIphoneCleanerApps } from "./best-iphone-cleaner-apps";
import { removeLocationFromPhotosIphone } from "./remove-location-from-photos-iphone";
import { searchPhotosByContentIphone } from "./search-photos-by-content-iphone";
import { clearSystemDataIphone } from "./clear-system-data-iphone";
import { iphonePhotoCleanupGuide } from "./iphone-photo-cleanup-guide";
import { howToCleanIphoneStorage } from "./how-to-clean-iphone-storage";
import { findDuplicateFilesMac } from "./find-duplicate-files-mac";
import { findLargeFilesMac } from "./find-large-files-mac";
import { removeStartupItemsMac } from "./remove-startup-items-mac";
import { deleteAppLeftoversMac } from "./delete-app-leftovers-mac";
import { xcodeDockerStorageMac } from "./xcode-docker-storage-mac";
import { uninstallAppsOnMac } from "./uninstall-apps-on-mac";
import { deleteLocalAiModels } from "./delete-local-ai-models";
import { uninstallProgramsWindows } from "./uninstall-programs-windows";
import { howToFreeUpRamWindows11 } from "./how-to-free-up-ram-windows-11";
import { cleanTempFilesCommandLineWindows } from "./clean-temp-files-command-line-windows";
import { ssdOverprovisioningGuide } from "./ssd-overprovisioning-guide";
import { systemVolumeInformationHugeFix } from "./system-volume-information-huge-fix";
import { browserCacheVsCookiesCleanup } from "./browser-cache-vs-cookies-cleanup";

export const articles: Article[] = [
  // 2027-01-01: Windows 1.1.41 Uygulamalar sayfası rehberi; iddialar Rust kaynak koduyla doğrulandı. 18 dil.
  uninstallProgramsWindows,
  // 2027-01-01: Mac 1.1.22 (Uygulamalar sayfası, Yapay zekâ ve geliştirici sekmesi) rehberleri; iddialar Mac kaynak koduyla doğrulandı. 18 dil.
  uninstallAppsOnMac,
  deleteLocalAiModels,
  howToFreeUpRamWindows11,
  cleanTempFilesCommandLineWindows,
  ssdOverprovisioningGuide,
  systemVolumeInformationHugeFix,
  browserCacheVsCookiesCleanup,
  microsoftPcManager,
  // 2026-11-18 eklenenler — Windows için beş rehber (hata raporları ve çökme dökümleri, Discord/Teams/Spotify/VS Code önbelleği,
  // Teslim Optimizasyonu, geliştirici paket önbellekleri, küçük resim önbelleği). 18 dil; uygulama özellikleri Rust kaynak koduyla doğrulandı.
  clearWindowsErrorReportingCrashDumps,
  clearDiscordTeamsSpotifyCacheWindows,
  deliveryOptimizationCacheWindows,
  clearDeveloperCachesWindows,
  clearThumbnailCacheWindows,
  // 2026-11-09 eklenenler — Mac için beş rehber (kopya dosya, büyük dosya, açılış öğeleri, uygulama artıkları, Xcode/Docker).
  // Her biri mevcut Mac makaleleriyle çakışmayan ayrı bir arama niyetini karşılar; uygulama özellikleri Mac kaynak koduyla
  // doğrulandı. 8 dil, keyTakeaways + FAQ + HowTo + tablo.
  findDuplicateFilesMac,
  findLargeFilesMac,
  removeStartupItemsMac,
  deleteAppLeftoversMac,
  xcodeDockerStorageMac,
  // 2026-11-03 eklenenler — iOS GEO SEO uyumlu Sistem Verileri, Fotoğraf Temizleme Haritası ve Telefon Temizleme rehberleri. 8 dil.
  clearSystemDataIphone,
  iphonePhotoCleanupGuide,
  howToCleanIphoneStorage,
  // 2026-10-30 eklenenler — iPhone 1.1.10 (Konumu ve bilgileri sil) ve 1.1.2 (içeriğe/yere göre arama)
  // özelliklerine dayanan iki rehber. 8 dil, keyTakeaways + FAQ + HowTo + tablo.
  removeLocationFromPhotosIphone,
  searchPhotosByContentIphone,
  // 2026-10-26 eklenenler — iPhone uygulamasının 1.1.x özelliklerine (kaydırma, Kişiler, Kasa, sohbet
  // medyası, ekran görüntüsü sınıflandırma, bulanık, benzer videolar, Live Photo) dayanan dokuz rehber.
  // 2026-09-17'deki üç iPhone rehberiyle çakışmaz; her biri ayrı bir arama niyetini karşılar. 8 dil.
  swipeToDeletePhotosIphone,
  mergeDuplicateContactsIphone,
  hidePhotosIphone,
  deleteWhatsappPhotosIphone,
  deleteScreenshotsIphone,
  deleteBlurryPhotosIphone,
  findDuplicateVideosIphone,
  livePhotosStorageIphone,
  bestIphoneCleanerApps,
  // 2026-09-19 eklenenler — Windows 11 24H2 güncelleme temizleme bug'ı ve Steam Shader Cache
  windows1124h2CacheBug,
  steamShaderCacheCleanup,
  // 2026-09-17 eklenenler — iPhone (DiskMop: Photo & Video Cleaner) ve Android (Disk Mop) için
  // altı mobil rehber. Konular mevcut android-storage-full ile ÇAKIŞMAZ: her biri o makalenin
  // bir bölümünü değil, ayrı bir arama niyetini (Son Silinenler, kopya/benzer, video boyutu,
  // WhatsApp medyası, önbellek, Android kopya) karşılar. 8 dil, keyTakeaways + FAQ + HowTo + tablo.
  iphoneStorageFull,
  findDuplicateSimilarPhotosIphone,
  reduceVideoSizeIphone,
  whatsappStorageFullAndroid,
  clearCacheAndroid,
  deleteDuplicatePhotosAndroid,
  // 2026-09-04 eklenenler — listede en üstte, en yeni içerik önce görünsün.
  // Windows'a özel beş rehber: hepsi "PC yavaşladı / gereksiz dosya" niyetini
  // karşılar ama mevcut speed-up-computer ve free-disk-space makaleleriyle
  // ÇAKIŞMAZ; her biri o başlıkların cevaplamadığı belirli bir soruyu alır.
  windowsInstallerFolderCleanup,
  deleteOldUserProfilesWindows,
  windowsSearchIndexSlow,
  systemRestorePointsTakingSpace,
  windowsSlowAfterUpdate,
  wslDockerDiskSpace,
  androidStorageFull,
  icloudTakingUpMacStorage,
  ssdSlowsDownWhenFull,
  driveCapacityLessThanAdvertised,
  isItSafeToDeleteWindowsFiles,
  howMuchFreeDiskSpaceDoINeed,
  windowsUpdateNotEnoughSpace,
  ssdHealthCheckWindows,
  onedriveTakingUpSpace,
  macPurgeableSpaceLocalSnapshots,
  macKeeper,
  cleanMyPc,
  autoEmptyRecycleBin,
  diskSpaceForGaming,
  clearCacheWindows11,
  macStartupDiskFull,
  appdataCleanup,
  pagefileHiberfil,
  winsxsCleanup,
  windowsOldFolder,
  cleanUpDownloadsFolder,
  storageSense,
  flushDnsCache,
  clearSystemDataMac,
  findLargeFilesWindows,
  deleteTemporaryFilesWindows,
  wiztree,
  findDuplicateFilesWindows,
  fix100DiskUsageWindows,
  cDriveFullForNoReason,
  uninstallLeftovers,
  ccleaner,
  cleanmymac,
  bleachbit,
  wiseDiskCleaner,
  glaryUtilities,
  avgTuneup,
  iobit,
  treesize,
  windirstat,
  daisydisk,
  avastCleanup,
  windowsDiskCleanup,
  freeDiskSpace,
  speedUpComputer,
  slowStartupFix,
  bestDiskCleaners,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getAllSlugs(): string[] {
  return articles.map((a) => a.slug);
}

/**
 * Makalenin gerçekten yazılı olduğu diller. Yeni 10 dilde (ar he id ko pl ro ru
 * th vi zh-Hans) yalnız çevrilmiş makaleler var; olmayanlar İngilizceye düşüp
 * kopya sayfa üretmesin diye sayfa, liste, sitemap ve hreflang bu listeye bakar.
 */
export function articleLocales(article: Article): string[] {
  return LOCALES.filter((l) => Boolean(article.content[l]));
}

export function articlesIn(locale: string): Article[] {
  return articles.filter((a) => Boolean(a.content[locale]));
}
