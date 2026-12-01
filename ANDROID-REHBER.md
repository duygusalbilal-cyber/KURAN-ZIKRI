# Android APK (bilgisayarsız)

1. Şu dosyaları GitHub deposunun ana klasörüne yükle: `package.json`, `capacitor.config.json`, `.github/workflows/android.yml` (klasör yoluyla birlikte; GitHub'da "Add file > Create new file" ile `.github/workflows/android.yml` yazıp içeriği yapıştırabilirsin).
2. Depoda **Actions** sekmesi > **Android APK** > **Run workflow**.
3. ~5-8 dk sonra çalışma bitince sayfanın altında **zikr-i-furkan-apk** çıktısını indir (zip içinde app-debug.apk).
4. APK'yı telefona at, kur ("bilinmeyen kaynaklara izin ver" gerekir) ve dene.

Not: Bu debug APK testtir. Play Store için imzalı AAB, AdMob ve satın alma sonraki adımlardır.
