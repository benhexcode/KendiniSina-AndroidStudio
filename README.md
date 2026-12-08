# KendiniSına – Android Studio Projesi

Matematik, Fizik, Kimya, Biyoloji, Tarih ve Din Kültürü (9, 10, 11. sınıf) testlerini tek uygulamada toplar. Çevrimdışı çalışır (WebView).

## Açma
File > Open > `KendiniSina` klasörü > Sync. `local.properties` yoksa `sdk.dir=...` ile Android SDK yolunu tanımlayın.

## .aab oluşturma
Build > Generate Signed App Bundle / APK > Android App Bundle > release.

## Notlar
- `applicationId "com.kendinisina.app"`; yayından önce gerekirse değiştirin, her yüklemede `versionCode` artırın.
- İçerik `app/src/main/assets/data.js` dosyasındadır (ders > bölüm > konu > soru). Yeni soru eklemek için bu dosyayı düzenleyin.
