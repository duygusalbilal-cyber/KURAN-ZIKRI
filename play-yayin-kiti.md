# Google Play Yayın Kiti: Zikr-i Furkan

Bu dosya, Play Console'da dolduracağınız alanlar için hazır metinleri ve kontrol listesini içerir. Bazı maddeler Aşama 2'de (Android paketi, AdMob, Play Faturalandırma) tamamlanacak özelliklere bağlıdır. Play'in şartları değişebilir; yayınlamadan önce Play Console'daki güncel yönergeleri doğrulayın.

## 1. Başlamadan önce gerekenler
- Google Play Geliştirici hesabı (tek seferlik ücret). Bireysel hesaplarda üretime çıkmadan önce kapalı testte belirli sayıda test kullanıcısıyla belirli gün test yapma şartı olabilir; güncel şartı Play Console'da kontrol edin.
- AdMob hesabı (reklam için) ve ödeme profili (satın alma için).
- Herkese açık gizlilik politikası bağlantısı: `gizlilik.html` dosyasını GitHub deponuza `index.html` ile aynı yere yükleyin. Adres: **https://duygusalbilal-cyber.github.io/gizlilik.html** (uygulama bir alt klasördeyse klasör adını ekleyin). Play Console'daki "Gizlilik politikası" alanına bu adresi girin.
- Mağaza iletişim bilgisi: Play Console, mağaza girişinde bir e-posta adresi ister; bunu kendi hesabınızdan girin (bu dosyaya yazılmadı).
- Android paketi (AAB): Aşama 2'de Capacitor ile hazırlanacak. Hedef API düzeyi için Play'in güncel şartına bakın.

## 2. Mağaza girişi
**Uygulama adı** (en fazla 30 karakter, 28): Zikr-i Furkan: Kur'an ve Dua

**Kısa açıklama** (en fazla 80 karakter, 76): Kur'an, meal, hadis, dua, esma, ilmihal, zikir ve namaz vakitleri tek yerde.

**Tam açıklama** (en fazla 4000 karakter, 1446):

Zikr-i Furkan; Kur'an'ı okumak, dinlemek ve anlamak, günlük ibadet ve zikirlerinizi takip etmek için hazırlanmış bir uygulamadır.

KUR'AN
• 114 sûre; Arapça metin, Türkçe okunuş ve Türkçe meal
• Dört farklı meal seçeneği
• Ayet ayet dinleme, sûreyi baştan sona çalma, ayet tekrarı ve hız ayarı
• Beş kâri seçeneği
• Ekran kapalıyken de dinleme
• Yer imi, ayet kopyalama ve yazı boyutu ayarı
• Sûreleri çevrimdışı kaydetme

HER GÜN YENİ İÇERİK
• Günün ayeti, hadisi, duası, esması ve sünneti
• Kıssalar, Kur'an'daki dualar ve Esmaü'l-Hüsna (ebced ve Kur'an'daki yerleriyle)
• Mucizeler: ayet, tefsir, bilimsel yorum ve yorumların sınırları ayrı gösterilir

BUGÜN NASIL HİSSEDİYORSUN?
• Üzüntü, yalnızlık, kaygı, umutsuzluk, pişmanlık gibi hâllere uygun ayet, hadis ve gönül sözleri
• Sabah, öğle, akşam ve gece için ayrı manevi rehber
• Her seferinde farklı içerik

ÖĞRENME
• İlmihal: abdest, gusül, namaz, oruç, zekât, hac, helal-haram
• Peygamberler, sahabeler, âlimler ve önemli tarihî olaylar
• Hadislerde kaynak ve derece (sahih, hasen) gösterilir

TAKİP
• Zikir sayacı, hatim takibi, günlük hedefler ve istatistikler
• Namaz vakitleri (şehir veya konuma göre)
• Kişisel notlar ve kaydedilenler
• Ayet ve hadisleri görsel olarak paylaşma

GENEL
• Dört tema
• Gelişmiş arama
• Hesap açmak gerekmez

Bu uygulamadaki yorum ve nasihat niteliğindeki metinler ayrıca etiketlenmiştir. Dinî hükümler için müftülüğe veya bir din görevlisine danışınız.

> Aşama 2 tamamlanınca "Reklamsız kullanım seçeneği" gibi satırları ekleyin. Uygulamada henüz olmayan özellikleri açıklamaya yazmayın.

**Kategori:** Books & Reference. Alternatif: Lifestyle.

**Etiketler/anahtar sözcükler:** Kur'an, meal, dua, zikir, namaz vakitleri, ilmihal, hadis, esma.

## 3. Görseller
| Görsel | Boyut | Dosya |
|---|---|---|
| Uygulama simgesi | 512x512 PNG | `icon-512.png` |
| Özellik grafiği | 1024x500 | `play-ozellik-grafigi-1024x500.png` |
| Telefon ekran görüntüleri | en az 2, önerilen 4-8 | Kendi telefonunuzdan, gerçek içerikle alın |

Ekran görüntüsü önerisi: Kur'an okuma, Bugün (ruh hâli), Mucizeler, Esma, İlerleme, tema seçeneği.

## 4. Uygulama içeriği formları
**Reklam beyanı:** "Uygulama reklam içeriyor" = Evet (AdMob eklendikten sonra).

**Uygulama erişimi:** Giriş gerekmez, tüm bölümler açıktır.

**Hedef kitle:** 13 yaş ve üzeri seçin. Çocuklara yönelik olarak işaretlemeyin; çocuk politikaları çok sıkıdır.

**İçerik derecelendirme anketi (IARC):** Dinî içerik; şiddet, cinsellik, kumar, kullanıcı etkileşimi veya konum paylaşımı yok. Anketi gerçeğe uygun doldurun.

**Haber, sağlık, finans uygulaması:** Hayır. (Sağlıkla ilgili genel notlar tıbbi tavsiye değildir; uygulamada hekime yönlendirme yer alır.)

## 5. Veri güvenliği formu (Aşama 2 sonrası hâline göre)
Aşağıdaki yanıtlar planlanan Android sürümüne göredir. Gerçek uygulamayı bitirince, kullandığınız SDK'ların açıklama sayfalarına (özellikle AdMob) göre kontrol edin.

- **Veri topluyor veya paylaşıyor musunuz?** Evet.
- **Veriler aktarım sırasında şifreleniyor mu?** Evet (HTTPS).
- **Kullanıcı hesabı açılıyor mu?** Hayır. Sunucuda kullanıcı verisi tutulmaz; notlar, ilerleme ve ayarlar yalnızca cihazdadır.
- **Silme talebi:** Hesap olmadığı için uygulamayı kaldırmak veya uygulama verilerini temizlemek yeterlidir.

| Veri türü | Toplanıyor mu | Paylaşılıyor mu | Amaç | Not |
|---|---|---|---|---|
| Cihaz veya diğer kimlikler (reklam kimliği) | Evet | Evet (Google AdMob) | Reklamlar | Zorunlu; ücretsiz sürümde |
| Uygulama bilgileri ve performans (çökme/tanılama) | AdMob SDK'sına göre | AdMob'a göre | Analiz, reklamlar | AdMob açıklama sayfasına bakın |
| Konum (yaklaşık/kesin) | Evet, isteğe bağlı | Hizmet sağlayıcıya (namaz vakitleri) | Uygulama işlevi | Yalnızca "Konumumu kullan" dendiğinde; saklanmaz |
| Satın alma geçmişi | Google Play yönetir | Hayır | Uygulama işlevi | Play Faturalandırma kapsamında |

Kişisel not ve ruh hâli tercihleri cihaz dışına çıkmadığı için toplanan veri olarak işaretlenmez.

## 6. Android manifest izinleri (Aşama 2'de eklenecek)
- `INTERNET`
- `POST_NOTIFICATIONS` (Android 13 ve üzeri, bildirim için)
- `ACCESS_COARSE_LOCATION` (isteğe bağlı, namaz vakitleri için)
- `com.android.vending.BILLING` (satın alma)
- `com.google.android.gms.permission.AD_ID` (AdMob, reklam kimliği)

## 7. Yayın öncesi riskler
1. **Telif ve lisans.** Meal metinleri (özellikle Diyanet, Yaşar Nuri Öztürk ve Diyanet Vakfı mealleri) ve kâri ses kayıtları, reklamlı ticari bir uygulamada kullanım için ilgili hak sahiplerinin iznine tabi olabilir. Şu an içerik Al Quran Cloud ve EveryAyah hizmetlerinden alınıyor; bu, sizin yeniden dağıtım hakkınız olduğu anlamına gelmez. Play'de telif şikâyeti uygulamanın kaldırılmasına yol açabilir. Yayından önce her meal ve her kâri için izin/lisans durumunu doğrulayın; gerekirse lisansı net olan meallere ve kayıtlara geçin.
2. **Yanıltıcı beyan.** Mağaza metni ve ekran görüntüleri uygulamada gerçekten bulunan özellikleri göstermeli.
3. **Dinî içerik doğruluğu.** Hadis dereceleri ve ilmihal metinleri yayından önce bir din görevlisine kontrol ettirilmelidir.
4. **Mucizeler bölümü.** Bilimsel yorumlar ayrı etiketle ve sınırlarıyla sunuluyor; bunu mağaza metninde de "kesin bilimsel ispat" gibi ifadelerle abartmayın.
5. **Yapay zekâ asistanı (Aşama 3).** Eklenirse gizlilik politikası ve Veri güvenliği formu (kullanıcı soruları üçüncü taraf bir hizmete gidecektir) güncellenmeli.
