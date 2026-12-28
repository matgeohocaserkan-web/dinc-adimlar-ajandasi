# Dinç Adımlar Ajandası: telefon ve tablet uygulaması

**Yayındaki adres:** https://matgeohocaserkan-web.github.io/dinc-adimlar-ajandasi/  
Güncelleme: dosyaları GitHub'daki `dinc-adimlar-ajandasi` deposuna yüklemek yeterli; birkaç dakika içinde yayına girer.

Bu klasör, ajandanın kurulabilir web uygulaması (PWA) sürümünü içerir. Uygulamayı yükledikten sonra:

- Kendi simgesiyle ana ekranda durur ve tam ekran açılır.
- İnternet olmadan çalışır.
- Android, iPhone, iPad ve bilgisayarda kullanılabilir.

## 1. Uygulamayı bir web adresine koyun (bir kez)

PWA'nın kurulabilmesi için dosyaların **https** ile yayınlanması gerekir. Aşağıdaki iki yolun ikisi de ücretsizdir.

**Netlify Drop (en kolayı, hesap açmak birkaç dakika)**
1. https://app.netlify.com/drop adresini açın.
2. `ozel-ders-pwa` klasörünü sayfaya sürükleyin. Zip dosyasını açıp içindeki klasörü sürükleyin.
3. Size `https://….netlify.app` biçiminde bir adres verilir. Bu adresi telefonda açın.

**GitHub Pages**
1. GitHub'da yeni bir depo oluşturun ve bu klasördeki tüm dosyaları yükleyin.
2. Depoda Settings → Pages → Branch: `main`, klasör: `/ (root)` seçip kaydedin.
3. Birkaç dakika sonra `https://kullaniciadi.github.io/depo-adi/` adresinde yayına girer.

## 2. Telefona veya tablete yükleyin

- **Android (Chrome):** Adresi açın. Ya **Uygulamayı yükle** düğmesine dokunun ya da menüden (⋮) **Uygulamayı yükle / Ana ekrana ekle**'yi seçin.
- **iPhone / iPad (Safari):** Adresi açın. **Paylaş** düğmesine, ardından **Ana Ekrana Ekle**'ye dokunun.
- **Bilgisayar (Chrome / Edge):** Adres çubuğundaki yükleme simgesine tıklayın.

Android'de simgeye uzun basınca **Ders ekle**, **Öğrenci ekle** ve **Ödev ver** kısayolları çıkar.

## 3. Verileriniz

- Bütün kayıtlar yalnızca o cihazda saklanır. Hiçbir sunucuya gönderilmez.
- Uygulamayı silmek ya da tarayıcı verilerini temizlemek kayıtları da siler. Bu yüzden ara sıra **Yedek → Yedeği indir** ile yedek alın. Çıkan JSON dosyasını Drive, iCloud veya e-postanızda saklayın.
- Başka bir cihaza geçmek için yedek dosyasını yeni cihazda **Yedek → Yedekten geri yükle** ile açın.
- Yedek dosyasını seçince iki seçenek çıkar: **Yerine geçecek şekilde geri yükle** bu cihazdaki verileri yedekle değiştirir; **Mevcut verilerle birleştir** bu cihazdaki verileri korur, yalnızca yeni kayıtları ekler. Birleştirmede öğrenciler adlarına göre eşleştirilir, boş alanları doldurulur, aynı sınav ikinci kez eklenmez. Başka bir cihazdan (ör. claude.ai'deki ajandadan) gelen aktarım dosyaları için birleştirmeyi kullanın.
- iPhone'da Safari'de açılan sayfa ile ana ekrandaki uygulamanın verileri ayrıdır. Ana ekrandaki uygulamayı kullanın.

## 4. claude.ai sürümünden farkları

Aşağıdaki özellikler Claude hesabınıza bağlı çalıştığı için bu sürümde **yoktur**:

- Google Takvim eşitlemesi
- Gmail taslağı (yerine **E-posta** düğmesi var; telefonun e-posta uygulamasını mesaj dolu olarak açar)
- Sesli komut
- Cihazlar arası otomatik eşitleme

Diğer her şey aynıdır:

- Haftalık plan, öğrenciler, ödemeler ve ödevler
- Sınavlar ve sonuç grafiği
- TYMM lise müfredatı
- Gelişim raporu ve PDF'i (telefonda doğrudan WhatsApp'a paylaşılabilir)
- Veli mesajları ve WhatsApp
- Aylık gelir raporu

## 5. Logo ve reklam

**Danışmanlık:** Ajandaya eklediğiniz her öğrenci Danışmanlık sekmesinde otomatik listelenir (yeni öğrenci eklemek yeterli).

- Her öğrenci için hedef sınav, hedef bölüm/okul, hedef puan/net, güçlü yönler, gelişim alanları ve çalışma planı (değiştikçe otomatik kaydedilir).
- Görüşme kayıtları: tarih, görüşülen (öğrenci/veli), konuşulanlar, alınan kararlar. Görüşme sıklığı seçilirse sıradaki görüşme tarihi önerilir.
- Ajandadan otomatik özet: son 30 gün ders sayısı, ödev yapma oranı, açık ödevler, son ve yaklaşan sınav.
- Sıradaki görüşme haftalık planda mor etiketle görünür; geciken görüşmeler sekmede kırmızı rozetle sayılır.
- Kayıtlar yedeğe dahildir; öğrenci silinirse danışmanlık kayıtları da silinir (geri alınabilir).

**Danışmanlık rehberi:** Danışmanlık sekmesinin üstünde iyi danışmanlığın 9 ilkesi, 10–15 dakikalık görüşme akışı ve 11. sınıf notu bulunur. Görüşme kaydına yanlış türleri (bilgi eksiği, dikkat hatası, süre sorunu), küçük ve ölçülebilir bir hedef ve hedef tarihi girilir; sonraki görüşmede hedefin sonucu işaretlenir. "Öğrenciye rehber gönder" öğrenciye yönelik kısa rehberi kopyalar, paylaşır ya da WhatsApp'ta açar.

**Gelişim raporu grafikleri:** Gelişim raporunda seçilen döneme göre üç grafik çizilir: haftalık (6 ayda aylık) ders saati sütun grafiği, ödev durumu yığılmış sütun grafiği (yapıldı, kısmen, yapılmadı) ve sınav ile sonuç belgesi başarı yüzdeleri çizgi grafiği (sınav türüne göre seriler). Grafiklerin üzerine gelince ayrıntı görünür; rapor PDF'ine de eklenir. Danışmanlık sekmesinde öğrencinin son 6 aylık başarı grafiği bulunur.

**Haftalık plan ve yapılacaklar:** Haftalık plan açılınca takvim ekrana sığacak şekilde küçülür; yatay kaydırma gerekmez. Her günün başlığındaki **+** ile o güne yapılacak iş eklenir; ödev teslimleri de günün üzerinde görünür. Yapılacağa dokunarak düzenleyebilir, "Yapıldı" işaretleyebilirsiniz; seçili günün yapılacakları sağdaki/alttaki gün panelinde onay kutularıyla listelenir.

**Ana menü:** Uygulama açılınca büyük simgeli kutulardan oluşan ana menü gelir: on iki bölüm ile Ders ekle, Öğrenci ekle ve Veliye mesaj kısayolları. Kutuların altında günün özeti yazar (bugünkü ders, açık ödev, yaklaşan sınav, belge sayısı). Bölümler arasında geçmek için sol üstteki **logoya** dokunun: tüm bölümlerin listesi açılır. Listedeki **Ana menü** kutulu menüye döndürür.

**Sonuç belgeleri:** Öğrencinin deneme sonuç belgesi, karne, yazılı kâğıdı ya da kurum raporu PDF olarak yüklenir (birden çok dosya, dosya başına en çok 32 MB). Öğrenci, tür, ders, tarih, net/puan ve not girilir; net/puan girilen sınav belgesi isteğe bağlı olarak Sınavlar sekmesine de işlenir ve grafikte görünür. PDF'ler cihazın kendi deposunda (IndexedDB) saklanır; Yedek dosyasına isteğe bağlı olarak eklenir. Belgeler öğrencinin analiz bölümlerine bağlıdır: Danışmanlık sekmesinde "Sonuç belgeleri analizi" (ortalama, türe göre ilk → son eğilimi, en iyi ve en düşük sonuç, son 5 belge), Gelişim raporunda seçilen döneme ait belgeler (rapor metnine de eklenir) ve Sınavlar sekmesindeki geçmiş sınavlarda PDF düğmesi. **Aç** düğmesi belgeyi uygulamanın içindeki görüntüleyicide gösterir (sayfa sayfa, büyüt/küçült, İndir); görüntüleyici çevrimdışı da çalışır. Dosya adında bir öğrencinin adı yazıyorsa PDF yüklenirken o öğrenciye kaydedilir (Türkçe harfsiz yazımlar da tanınır). Yanlış öğrenciye kaydedilmiş belgeler için sekmede **İsimlere göre düzenle** uyarısı çıkar; tek dokunuşla hepsi dosya adındaki öğrenciye taşınır, bağlı sınav kaydı da birlikte taşınır.

**Okul takvimi:** Özel TED Şanlıurfa Anadolu Lisesi 2026-2027 Matematik Sosyal Etkinlik İş Takvimi ve sorumlu öğretmen dağılımı ajandaya işlendi.

- **Haftalık planın üstündeki şerit** gösterilen haftanın ayına ait okul görevlerini (pano, sorumlu öğretmen) ve o haftanın soru görevlerini (panoya soru: Serdar Altun, ağaca soru: Serkan Dinç; Ekim'den Mayıs sonuna her hafta) gösterir; kutucukla "yapıldı" işaretlenir.
- **Okul takvimi sekmesi:** ay ay tüm etkinlikler, sorumluya göre süzme, yapılanları gizleme, hafta hafta soru takibi. Ay içine yayılan bir etkinliğe kesin gün verirseniz (ör. Tales Müzesi gezisi) o gün takvimde görünür. 14 Mart Dünya Matematik Günü takvimde hazır.
- İşaretler yedek dosyasına dahildir.

**Giriş ekranı ve şifre:** Uygulama açılırken canlı logonuz, sloganınız ve küçük bir duyuru kartı gösterilir; ajandaya "Giriş" düğmesiyle geçilir.

- **İlk açılışta** bir şifre belirlersiniz (en az 4 karakter). Sonraki her açılışta şifre sorulur; aynı oturumda sayfa yenilenince tekrar sorulmaz.
- Üst menüdeki **Kilitle** düğmesi ajandayı hemen kilitler (öğrenciler yanındayken işe yarar).
- **Şifreyi değiştir:** giriş ekranında mevcut şifre + yeni şifre ile.
- 5 hatalı denemeden sonra giriş 30 saniye (sonra 1, 2, 4… dakika) bekletilir.
- **Şifremi unuttum:** Şifre kurtarılamaz. Sıfırlamak için `SİL` yazmanız gerekir ve bu cihazdaki **tüm ajanda verileri silinir**. Bu yüzden düzenli olarak **Yedek** alın.
- Şifre bu cihazda yalnızca güvenli bir özet (PBKDF2) olarak saklanır; düz hâli hiçbir yere kaydedilmez veya gönderilmez. Bu bir cihaz kilididir: veriler tarayıcı deposunda şifrelenmeden durur, telefonunuzun ekran kilidini de açık tutun.
- **Canlı logo:** Logodaki × ve + gözler döner, ışık parlar, dalga salınır, gülümseme ve koşan/tırmanan figürler hareket eder. Hepsi logonun kendi parçalarıdır. Cihazda "hareketi azalt" açıksa logo durağan kalır.

Ayarlar `marka.js` → `giris` bölümünde: şifresiz kullanım için `sifre: false`, hareketsiz logo için `canliLogo: false`, giriş ekranını tamamen kapatmak için (yalnız şifre kapalıyken) `goster: false`, renkler için `renk`/`vurgu`.


> **Hazır ayar:** Logo (`marka/logo.png`) ve reklam kartı "Serkan Dinç Matematik" sitesindeki logo ve tanıtım metniyle doldurulmuştur. Uygulama simgeleri (`icons/`) de bu logodan üretildi. Değiştirmek için `marka.js` dosyasını düzenleyin.


Logonuzu ve reklamınızı `marka.js` dosyasından yönetirsiniz:

1. Logo ve reklam görsellerini `marka` klasörüne koyun. Örnek adlar: `logo.png`, `reklam.jpg`.
2. `marka.js` dosyasını bir metin düzenleyicide açın ve alanları doldurun. Örnekler:
   - `logo: "marka/logo.png"`
   - `ad: "Kurum adınız"`
   - Reklam için önce `goster: true` yapın, sonra `baslik`, `metin`, `link` ve `gorsel` alanlarını doldurun.
3. Klasörü yeniden yükleyin.

Logonuz uygulamanın başlığında ve PDF gelişim raporunun üstünde görünür. Reklamınız sekmelerin altında (`yer: "ust"`) ya da sayfanın en altında (`yer: "alt"`) bir kart olarak çıkar. Boş bıraktığınız alanlar hiç görünmez.

## 6. Güncelleme

Dosyaları aynı adrese yeniden yüklediğinizde, açık olan uygulamada **"Yeni sürüm hazır – Yenile"** bildirimi çıkar. Elle değişiklik yaptıysanız `sw.js` içindeki `SURUM` değerini değiştirin. Aksi hâlde eski sürüm önbellekte kalır.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `index.html` | Uygulamanın kendisi |
| `manifest.webmanifest` | Uygulama adı, simgeleri ve kısayolları |
| `sw.js` | İnternetsiz çalışma için önbellek |
| `marka.js`, `marka/` | Logo ve reklam ayarları |
| `icons/` | Uygulama simgeleri |
| `fonts/` | Schibsted Grotesk yazı tipi (SIL OFL 1.1) |
| `lib/` | PDF oluşturma kütüphaneleri: html2canvas 1.4.1 ve jsPDF 2.5.1, MIT lisanslı |
