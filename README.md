# Tatlıcı Şef'in Tatlı Tarifleri
## CEN303 Web Mobil Programlama Dersi Final Projesi

Canlı site: **https://hacifazlioglunisanur.github.io/cen303-web-mobil-programlama-final-projesi/** 

GitHub repo: **https://github.com/hacifazlioglunisanur/cen303-web-mobil-programlama-final-projesi**

## Projenin amacı

Tatlı tariflerini kolayca bulabileceğiniz ve beğendiklerinizi favorilerinize ekleyebileceğiniz bir tatlı tarifi sitesi. Site, CEN303 Web Mobil Programlama dersinin final projesi olarak hazırlandı.

### Hedef kitle

Tatlı yapmayı seven her yaştan kişi.

### Özellikler

- **Arama:** Arama kutusuna yazdıkça tarifler anında süzülür.
- **Kategori filtresi:** Tarifler kategoriye göre filtrelenebilir, arama ile birlikte de kullanılabilir.
- **Tarif detayı:** "Tarifi gör" düğmesi ile malzemeler ve yapılış adımları açılıp kapanır.
- **Favoriler:** Beğenilen tarifler favorilere eklenir. Favoriler tarayıcıda saklanır, sayfa yenilense de kaybolmaz.
- **Koyu tema:** Açık ve koyu tema arasında geçiş yapılabilir, seçim hatırlanır.
- **Responsive tasarım:** Site telefon, tablet ve bilgisayarda düzgün görünür. Küçük ekranlarda açılır menü kullanılır.
- **İletişim formu:** Form alanları doğrulanır, hata ve başarı mesajları gösterilir.
- **Veri yükleme:** Tarifler `data.json` dosyasından yüklenir. Yükleme sırasında ve hata durumunda kullanıcıya mesaj gösterilir.

### Kullanılan teknolojiler

- **HTML:** Sayfaların iskeleti.
- **CSS:** Görünüm ve responsive yapı.
- **JavaScript:** Etkileşim (arama, filtre, favori, tema, form kontrolü, veri yükleme).

Site yalnızca HTML, CSS ve JavaScript ile yazıldı, hiçbir framework veya kütüphane kullanılmadı.

### Not

Site şu an demo sürümündedir ve 6 tarif içerir.

## Sayfaların açıklaması

### Ana sayfa (`index.html`)

Sayfanın üstünde site adı, ana menü ve tema düğmesi bulunur. Dar ekranlarda menü, üç çizgili bir düğmeye dönüşür ve tıklayınca açılıp kapanır. Orta kısımda kısa bir tanıtım metni ve "Tarifleri Keşfet" düğmesi vardır, bu düğme kullanıcıyı `tarifler.html` sayfasına yönlendirir. Sayfanın alt kısmında, her biri kısa bir açıklama içeren tatlı kategorisi kartları yer alır.

### Tarifler sayfası (`tarifler.html`)

Sayfanın üstünde bir arama kutusu ve bir kategori seçme kutusu bulunur. Kullanıcı arama kutusuna yazdıkça tarifler anında süzülür, kategori seçince de liste o kategoriye göre güncellenir. İkisi birlikte kullanılabilir. Eşleşen tarif yoksa kullanıcıya bilgi mesajı gösterilir. Tarifler `data.json` dosyasından yüklenir. Yükleme sırasında "yükleniyor", yükleme başarısız olursa hata mesajı görünür.

Her tarif kartında başlık, favori düğmesi, tarifin görseli, kısa açıklama, hazırlık ve pişirme süresi ile porsiyon bilgisi bulunur. Favori düğmesine basınca tarif favorilere eklenir veya çıkarılır. Favoriler tarayıcıda saklandığı için sayfa yenilense de korunur. "Tarifi gör" düğmesi, tarifin malzemelerini ve yapılış adımlarını açar. Düğmeye tekrar basınca bu bölüm kapanır.

### İletişim sayfası (`iletisim.html`)

Sayfada bir başlık ve üç alanlı bir iletişim formu bulunur: ad soyad, e-posta ve mesaj. Form gönderilmeden önce JavaScript ile kontrol edilir. Eksik veya hatalı doldurulan her alanın hemen altında, hatayı açıklayan bir mesaj görünür. Tüm alanlar doğru doldurulursa başarı mesajı gösterilir ve form temizlenir.


## Gereksinim tablosu

Aşağıdaki satır numaraları kodun dondurulmuş (son) hâline göredir.

| Katman | Gereksinim | Karşılandığı yer |
|---|---|---|
| HTML | En az 3 sayfa, ortak gezinme menüsü | `index.html`, `tarifler.html`, `iletisim.html`; menü her sayfada `<nav>`, satır 16-22 |
| HTML | Anlamsal etiketler | `<header>` 14, `<nav>` 16, `<main>` 26, `<footer>` (`index.html` 58, `tarifler.html` 52, `iletisim.html` 50); `<section>` `index.html` 27 ve 32; `<article>` `index.html` 35-51 ve `js/main.js` 24 |
| HTML | meta viewport | Üç sayfada da satır 5 |
| HTML | Doğrulama nitelikli form | `iletisim.html` 28-48; `minlength` ve `required` 31, `type="email"` ve `required` 36, `minlength` ve `required` 41 |
| HTML | Anlamlı alt metin | `js/main.js` 36 (`alt = tarif.gorselAlt`) ve `data.json` içindeki `gorselAlt` alanları |
| CSS | Tek harici stil dosyası | `css/style.css`; üç sayfada da satır 11'de bağlı |
| CSS | Flexbox | `css/style.css` 30 (`body`), 38 (`header`), 52 (`nav ul`), 145 (`.filtre-alani`) |
| CSS | CSS Grid | `css/style.css` 78-79 (`#tarif-listesi`), 168-169 (`.kategori-listesi`) |
| CSS | En az iki kırılma noktalı medya sorgusu | `css/style.css` 271 (`max-width: 700px`), 294 (`max-width: 480px`) |
| CSS | Mobilde açılıp kapanan menü | HTML: düğme satır 24 (üç sayfada); CSS: 128-135 ve 272-292; JS: `js/main.js` 127-139 |
| CSS | CSS değişkenleri (`:root`) | `css/style.css` 4-15 (koyu tema değerleri 16-24) |
| CSS | Geçiş (`transition`) | `css/style.css` 93, 179, 233, 247 |
| CSS | `:hover` durumu | `css/style.css` 104, 121, 181, 235, 249 |
| CSS | `:focus` durumu | `css/style.css` 125, 157, 206, 252 |
| JS | Harici `.js`, satır içi olay yok | `js/main.js`; `<script>` `index.html` 59, `tarifler.html` 53, `iletisim.html` 51; HTML'de `onclick` vb. yok |
| JS | `addEventListener` ile en az 3 farklı olay | `click` (`js/main.js` 52, 62, 130, 228), `change` (142), `input` (148, 219), `submit` (181) |
| JS | JSON verisinden `createElement` ile öğe oluşturma | `js/main.js` 23-85 (`tarifKartiOlustur`), 86-111 (`detayKutusuOlustur`), 122-125 (döngü) |
| JS | Arama ve filtreleme | `js/main.js` 152-162 (`tarifleriFiltrele`); arama 153 ve 157, kategori 154 ve 158; olaylar 142 ve 148 |
| JS | `classList` ile görünüm değiştirme | `js/main.js` 43-50, 94, 131 (menü), 176 (favori), 229 ve 239 (koyu tema) |
| JS | `fetch` ve `async/await` | `js/main.js` 2 (`async function`), 6 (`await fetch`), 10 (`await yanit.json()`) |
| JS | "Yükleniyor" durumu | `tarifler.html` 45; `js/main.js` 4 ve 16 |
| JS | Hata durumu | `tarifler.html` 46; `js/main.js` 7-9 (`throw`), 12-14 (`catch`, `console.error`) |
| JS | `localStorage` | Favoriler: `js/main.js` 164 (okuma), 168 (yazma); tema: 231, 233, 238 |
| JS | Form doğrulama (`preventDefault`) | `js/main.js` 181-182; kontroller 192-213 |
| JS | Hata mesajı alanın yanında | `js/main.js` 223-225 (`hataYaz`); `iletisim.html` 32, 37, 42 (`.hata` alanları) |
| JS | Başarılı gönderimde geri bildirim | `js/main.js` 214-217; `iletisim.html` 46 (`.basarili`) |
| Güvenli kodlama | `textContent` kullanımı, `innerHTML` yok | `js/main.js` 32-40, 92-93, 98, 103, 184, 215, 224; projede `innerHTML` kullanılmadı |
| Güvenli kodlama | API anahtarı yok | Harici API kullanılmadı, veri `data.json` dosyasından okunur |
| Kod yönetimi | GitHub deposu, klasör düzeni | Depo bağlantısı en üstte; `css/`, `js/`, `img/` klasörleri |
| Yayın | Ücretsiz statik barındırma | GitHub Pages, bağlantı en üstte |

## Kullanılan API

Projede harici bir API kullanılmadı. Tarif verileri, projenin içindeki `data.json` dosyasında tutulur ve `fetch` ile `async/await` kullanılarak yüklenir. Yükleme sırasında bir bekleme mesajı, yükleme başarısız olursa hata mesajı gösterilir. Harici bir servis kullanılmadığı için API anahtarı gerekmez ve repoda anahtar bulunmaz.

## Ekran görüntüleri
### Ana Sayfa
<img src="img/ekran-goruntuleri/ana-sayfa-acik.png" alt="Ana sayfa, açık tema" width="500">
<img src="img/ekran-goruntuleri/ana-sayfa-karanlik.png" alt="Ana sayfa, karanlık tema" width="390">

### Tarifler Sayfası
<img src="img/ekran-goruntuleri/tarifler-sayfasi-acik.png" alt="Tarif sayfası, açık tema" width="325"> 
<img src="img/ekran-goruntuleri/tarif-sayfasi-karanlik.png" alt="Tarif sayfası, karanlık tema" width="500">

<img src="img/ekran-goruntuleri/tarifler-yuklenemedi-hata-mesaji.png" alt="Tarif sayfası, tarifler yüklenemedi hata mesajı" width="400">
<img src="img/ekran-goruntuleri/tarif-bulunamadi-mesaji-acik.png" alt="Tarif sayfası, tarif bulunamadı mesajı" width="420">

### İletişim Sayfası
<img src="img/ekran-goruntuleri/iletisim-sayfasi-acik.png" alt="İletişim sayfası, açık tema" width="400">
<img src="img/ekran-goruntuleri/iletisim-sayfasi-karanlik.png" alt="İletişim sayfası, karanlık tema" width="320">

<img src="img/ekran-goruntuleri/iletisim-sayfasi-karanlik-basari-mesaji.png" alt="İletişim sayfası, başarı mesajı karanlık tema" width="300">
<img src="img/ekran-goruntuleri/iletisim-sayfasi-acik-hata-mesajlari.png" alt="İletişim sayfası, hata mesajı açık tema" width="350">
<img src="img/ekran-goruntuleri/iletisim-sayfasi-karanlik-hata-mesajlari.png" alt="İletişim sayfası, hata mesajı karanlık tema" width="390">

### Telefon Görünümü
<img src="img/ekran-goruntuleri/telefon-boyutu-tarif-sayfasi-acik.png" alt="Telefon boyutu, tarif sayfası açık tema" width="290">
<img src="img/ekran-goruntuleri/telefon-boyutu-tarif-sayfasi-karanlik.png" alt="Telefon boyutu, tarif sayfası karanlık tema" width="400">

<img src="img/ekran-goruntuleri/canlida-ana-sayfa-telefon-goruntusu-karanlik.jpeg" alt="Canlıda telefon boyutu, ana sayfa karanlık tema" width="200">
<img src="img/ekran-goruntuleri/canlida-tarif-sayfasi-telefon-goruntusu-karanlik.jpeg" alt="Canlıda telefon boyutu, tarif sayfası karanlık tema" width="200">
<img src="img/ekran-goruntuleri/canlida-iletisim-sayfasi-basari-mesaji-telefon-goruntusu-karanlik.jpeg" alt="Canlıda telefon boyutu, iletişim sayfası başarı mesajı, karanlık tema" width="200">
<img src="img/ekran-goruntuleri/canlida-iletisim-sayfasi-hata-mesaji-telefon-goruntusu-karanlik.jpeg" alt="Canlıda telefon boyutu, iletişim sayfası hata mesajı, karanlık tema" width="200">


## Yapay zekâ kullanım beyanı

Bu projede yapay zekâ olarak **Claude** (Anthropic) kullandım. Claude'a "öğretmenim" rolü verdim: beni yönlendirsin, ama tüm işi yapmasın. Genel olarak şöyle çalıştık: Claude konuyu anlattı ve ne yapmam gerektiğini söyledi, kodu ben yazdım. Hata aldığımda önce kendim çözmeye çalıştım, takıldığımda hatanın yerini veya genel yazımı Claude gösterdi, kendi koduma uyarlamayı ben yaptım. Claude yazdığım kodu inceleyip hataları da gösterdi. Bir dosyanın veya fonksiyonun tamamını Claude yazmadı. README metinleri ve `favicon.svg` içeriği bunun istisnasıdır, aşağıda ayrıca belirttim. Bazı özellikler için ayrıca Google aramasından yardım aldım.

### Claude'un yardım ettiği yerler

**Proje planı ve iskelet**
- Proje iskeletini Claude'un yönlendirmesiyle kendim kurdum.

**HTML**
- `index.html`'i baştan kendim yazdım. Kodumdaki görünmez hataları (yazım hataları gibi) Claude fark ettirdi.
- Tarif arama alanında boş bir `label` kullandığımı Claude'un uyarısıyla fark ettim.
- `aria-live`, `aria-expanded` gibi erişilebilirlik özellikleri için Claude yönlendirdi, kodu ben yazdım.
- `data.json` yapısını çoğunlukla kendim yazdım. Claude yalnızca `gorselAlt` alanına görselde gördüğümü yazmam gerektiği konusunda beni uyardı, ben düzelttim.

**CSS**
- Header, kart ve Grid kurallarını yazarken Claude yön verdi, kodu ben yazdım. **Claude'un doğrudan verdiği satırlar:** `grid-template-columns` değeri, `box-shadow` için örnek değer ve `@media` sözdizimi örneği.
- Kendi bulup düzelttiğim hatalar: `body`'ye `padding: 0` yazıp sonra `margin: 0` olması (margin–padding karışıklığı), sınıf adı uyuşmazlığı (`menu-button` / `menu-butonu`, DevTools ile buldum).
- Claude'un işaret ettiği, düzeltmeyi benim yaptığım hatalar: `order` ve `width` kurallarının doğrudan çocuk öğeye yazılması gerektiği, koyu temada `--yazi-rengi` eksik olduğu için yazıların kaybolması, `margin-left: auto` ve `padding-top`'ın yanlış yere yazılması.
- Footer'ın sayfa altına sabitlenmesinde `display: flexbox` yazım hatasını Claude gösterdi, düzeltmeyi ben yaptım. Favori düğmesi hover rengindeki çakışmanın nedenini Claude açıkladı. Hover renginin mor olmasına ve iki hover kuralını tek kuralda birleştirmeye ben karar verdim.
- `.form-group input` gibi seçicilerin hangi öğeyi etkilediğini (seçici özgüllüğü) Claude açıkladı.
- `<a>` ve `<button>` farkını kendi cümlelerimle öğrendim ve yazdım.
- **`favicon.svg` dosyasının içeriğini Claude verdi.** `<link>` etiketini üç sayfaya ben ekledim ve test ettim.

**JavaScript**
- **Arama ve filtre:** `filter` fonksiyonunun `return` ile çalışma mantığı, `includes` ve `toLocaleLowerCase("tr")` kullanımı, closure fikri ve `filter`'ın yeni dizi döndürmesi konularında Claude yön verdi. Kodu kendim yazdım. Birleşik filtreyi ve "tarif bulunamadı" mesajını ben yazdım, mesajdaki hatayı kendim bulup düzelttim. `localStorage` ve `JSON.stringify/parse` kullanımında da Claude yönlendirdi, ben yazdım.
- **`fetch`, `async/await`, yükleniyor ve hata durumu:** Claude yönlendirdi, kodu ben yazdım.
- **`createElement` ile tarif kartları:** Başlangıçta Claude genel yazılışı gösterdi, içeriği tek başıma yazdım. Sonraki yerlerde yalnızca "şunu ekle" şeklinde yönlendirildim.
- **"Tarifi gör / gizle" düğmesi:** Claude yönlendirdi, kodu ben yazdım, takıldığım yerde yardım aldım. Detay kutusunun içeriğini ve JSON'daki malzeme ve yapılış verilerini kendi araştırmamla yazdım.
- **Mobil menü ve tema düğmesi:** Claude yönlendirdi. Hata çıkınca kendim çözmeye çalıştım, çözemediğimde (örneğin `aria-label` güncelleme) Claude nasıl yazılacağını gösterdi, kendi koduma uyarlamayı ben yaptım.
- **Favori düğmesi:** Claude yönlendirdi, takıldığımda genel yazımı gösterdi, uyarlamayı ben yaptım.
- **İletişim formu:** `submit`, `preventDefault`, `novalidate` ve `nextElementSibling` konularında Claude yönlendirdi, kodu ben yazdım. Tırnak içine `.value.trim()` yazma hatasının ve doğrulama kodunun yanlış yere yazılması hatasının yerini Claude gösterdi, düzeltmeyi ben yaptım. Beş farklı form senaryosunu (boş, kısa, geçersiz e-posta, boşluk, geçerli) ben test ettim.

**Test ve yayın**
- Test listelerini ve DevTools yöntemlerini Claude verdi, testleri ben yaptım. Siteyi farklı cihaz boyutlarında ve gerçek telefonda test ettim.
- GitHub Pages ile yayına alma adımlarında Claude yönlendirdi, ben uyguladım.

**Kod dondurma öncesi son tarama**
- Claude tüm dosyalarımı inceleyip küçük düzeltmeler önerdi: `data.json`'daki yazım hataları, Haşhaşlı Revani adımındaki eksik pişirme süresi, kullanılmayan bir CSS değişkeni, bir değişken adındaki yazım hatası ve menü düğmesinin `aria-label` değerinin duruma göre değişmesi. Düzeltmeleri ben yaptım.
- `aria-label` için ilk denemem yanlıştı (`setAttribute` yerine `localStorage` kullanmıştım). Claude yanlışın nerede olduğunu gösterdi, doğrusunu ben yazdım.
- Commit mesajlarının bir kısmı için Claude öneri verdi, ben commit edip yazdım. 

**README**
- Bölüm sırasını Claude önerdi.
- **"Projenin amacı":** Fikir ve içerik benim, cümleleri Claude düzenleyip Markdown biçimine getirdi. Özellik listesi için Claude önerdi, cümleleri bana göre düzenlendi.
- **"Sayfaların açıklaması", "Kullanılan API", "Yerelde çalıştırma" ve "Bilinen sınırlamalar ve kaynaklar":** Bilgileri, notları ve sayfa davranışlarını ben verdim, metinleri Claude yazdı.
- **Bu beyan:** Günlük olarak tuttuğum notlardan ve sorulara verdiğim cevaplardan Claude hazırladı, ben kontrol ettim.
- Ekran görüntülerinin çekilmesi, adlandırılması ve küçültülmesini ben yaptım. Görüntülerin README'ye yerleştirilme biçimini (`<img width>`) Claude önerdi.
- Gereksinim tablosunu Claude hazırladı (satır numaralarını dosyalarda arayarak çıkardı), ben beş satırı VS Code'da elle doğruladım.

### Benim yaptıklarım
- Tüm tasarım kararları, tarif içerikleri, görsel seçimi ve sitenin kodunun tamamı (yukarıda belirtilen küçük satır örnekleri ve `favicon.svg` dışında) bana aittir.
- Claude'un önerdiği şeylerin hepsini sorgulayıp denedim, yanlış çalışanları kendim düzelttim.

## Bilinen sınırlamalar ve kaynaklar

### Bilinen sınırlamalar

- **E-posta kontrolü:** İletişim formunda e-posta alanı yalnızca `@` işaretinin varlığına bakıyor. Tam doğrulama için düzenli ifade (regex) kullanılabilir.
- **Form gönderimi:** İletişim formu bilgiyi bir sunucuya göndermiyor, yalnızca başarı mesajı gösterip formu temizliyor.
- **Tarif sayısı:** Site demo sürümündedir ve şu an 6 tarif içerir.
- **Tarayıcıya özel veriler:** Favoriler ve tema tercihi tarayıcının `localStorage` alanında saklanır, bu yüzden başka bir cihaz veya tarayıcıda görünmez.

### Yerelde çalıştırma

Tarifler `fetch` ile `data.json` dosyasından yüklendiği için `tarifler.html` dosyası çift tıklanarak (`file://` ile) açılırsa tarayıcı güvenlik nedeniyle veriyi okumaz ve "Tarifler yüklenemedi" mesajı görünür. Siteyi yerelde doğru çalıştırmak için:

- **Canlı siteyi kullanın:** yukarıdaki canlı site bağlantısı.
- **Ya da** projeyi VS Code'da açıp **Live Server** eklentisiyle (`Go Live`) çalıştırın.

### Kaynaklar

**Tarifler:** Tarifler Nefis Yemek Tarifleri (nefisyemektarifleri.com) sitesindeki tariflerden yola çıkılarak hazırlandı. Yapılış adımları kendi cümlelerimle yeniden yazıldı, pişirme değerleri kendi denemelerime göre ayarlandı.

**Görseller:**

| Tarif | Fotoğrafçı | Kaynak |
|---|---|---|
| Chocolate Chip Cookie | Jennifer Pallian | [Unsplash](https://unsplash.com/photos/close-up-photo-of-baked-cookies-OfdDiqx8Cz8) |
| Brownie | Anna Przepiorka | [Unsplash](https://unsplash.com/photos/a-pile-of-brownies-sitting-on-top-of-a-white-plate-LjtviHokbr4) |
| Çift Renkli Kek | Arina Krasnikova | [Pexels](https://www.pexels.com/tr-tr/fotograf/gida-yemek-yiyecek-kesme-tahtasi-6212515/) |
| Haşhaşlı Revani | özlem kara | [Pexels](https://www.pexels.com/tr-tr/fotograf/istanbul-da-turk-cayi-ve-tatlisi-sunan-kafe-36901109/) |
| Yalancı Tavuk Göğsü | Gül Işık | [Pexels](https://www.pexels.com/tr-tr/fotograf/gida-yemek-yiyecek-el-20488815/) |
| Çikolatalı Sufle | rumeysabostan_ | [Pexels](https://www.pexels.com/tr-tr/fotograf/sicak-bir-ortamda-lezzetli-cikolatali-tatlilar-41335997/) |

**Yazı tipleri:** [Google Fonts](https://fonts.google.com/) üzerinden Playfair Display ve Plus Jakarta Sans.