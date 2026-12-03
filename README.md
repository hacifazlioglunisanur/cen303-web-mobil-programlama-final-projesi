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

Her tarif kartında başlık, favori düğmesi, tarifin görseli, kısa açıklama, hazırlık süresi ve porsiyon bilgisi bulunur. Favori düğmesine basınca tarif favorilere eklenir veya çıkarılır. Favoriler tarayıcıda saklandığı için sayfa yenilense de korunur. "Tarifi gör" düğmesi, tarifin malzemelerini ve yapılış adımlarını açar. Düğmeye tekrar basınca bu bölüm kapanır.

### İletişim sayfası (`iletisim.html`)

Sayfada bir başlık ve üç alanlı bir iletişim formu bulunur: ad soyad, e-posta ve mesaj. Form gönderilmeden önce JavaScript ile kontrol edilir. Eksik veya hatalı doldurulan her alanın hemen altında, hatayı açıklayan bir mesaj görünür. Tüm alanlar doğru doldurulursa başarı mesajı gösterilir ve form temizlenir.


## Gereksinim tablosu

## Kullanılan API

Projede harici bir API kullanılmadı. Tarif verileri, projenin içindeki `data.json` dosyasında tutulur ve `fetch` ile `async/await` kullanılarak yüklenir. Yükleme sırasında bir bekleme mesajı, yükleme başarısız olursa hata mesajı gösterilir. Harici bir servis kullanılmadığı için API anahtarı gerekmez ve repoda anahtar bulunmaz.

## Ekran görüntüleri
### Ana Sayfa
<img src="img/ekran-goruntuleri/ana-sayfa-acik.png" alt="Ana sayfa, açık tema" width="500">
<img src="img/ekran-goruntuleri/ana-sayfa-karanlik.png" alt="Ana sayfa, karanlık tema" width="390">

### Tarifler Sayfası
<img src="img/ekran-goruntuleri/tarifler-sayfasi-acik.png" alt="Tarif sayfası, açık tema" width="390"> 
<img src="img/ekran-goruntuleri/tarif-sayfasi-karanlik.png" alt="Tarif sayfası, karanlık tema" width="460">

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

## Bilinen sınırlamalar ve kaynaklar