let tumTarifler = [];
async function tarifleriYukle(){
    const hataMesaji = document.getElementById("hata-mesaji");
    const yukleniyorMesaji = document.getElementById("yukleniyor-mesaji");
    try{
        const yanit = await fetch("data.json");
        if (!yanit.ok){
            throw new Error("data.json'dan yanıt alınamadı");
        }
        tumTarifler = await yanit.json();
        tarifleriGoster(tumTarifler);
    }catch(hata){
        console.error("Tarifler yüklenemedi:", hata);
        hataMesaji.hidden = false;
    }finally{
        yukleniyorMesaji.hidden = true;
    }
}
const tarifListesiKutusu = document.getElementById("tarif-listesi");
if(tarifListesiKutusu){
    tarifleriYukle();
}
function tarifKartiOlustur(tarif){
    const kart = document.createElement("article");
    const baslik = document.createElement("h2");
    const favoriButton = document.createElement("button");
    const tarifGorsel = document.createElement("img");
    const tarifAciklama = document.createElement("p");
    const tarifPorsiyonu = document.createElement("p");
    const tarifSuresi = document.createElement("p");
    const detayButton = document.createElement("button");
    baslik.textContent = tarif.ad;
    favoriButton.textContent = "Favoriye ekle";
    favoriButton.type = "button";             
    tarifGorsel.src = tarif.gorsel;
    tarifGorsel.alt = tarif.gorselAlt;
    tarifAciklama.textContent = tarif.aciklama;
    tarifPorsiyonu.textContent = "Porsiyon: " + tarif.porsiyon;
    tarifSuresi.textContent = "Süre: " + tarif.sure;
    detayButton.textContent = "Tarifi gör";
    detayButton.type = "button";
    detayButton.setAttribute("aria-expanded", "false");
    kart.classList.add("tarif-karti");
    baslik.classList.add("tarif-basligi");
    favoriButton.classList.add("favori-button"); 
    tarifGorsel.classList.add("tarif-gorseli");
    tarifAciklama.classList.add("tarif-aciklamasi");
    tarifPorsiyonu.classList.add("tarif-porsiyonu");
    tarifSuresi.classList.add("tarif-suresi");
    detayButton.classList.add("detay-button");
    const detayKutusu = detayKutusuOlustur(tarif);
    detayButton.addEventListener("click", function(){
        detayKutusu.hidden = !detayKutusu.hidden;
        const acikMi = !detayKutusu.hidden;
        detayButton.setAttribute("aria-expanded", acikMi);
        if(acikMi){
            detayButton.textContent = "Tarifi gizle";
        }else{
            detayButton.textContent = "Tarifi gör";
        }
    });
    favoriButton.addEventListener("click", function(){
        let favoriler = favorileriOku();
        if(favoriler.includes(tarif.id)){
             favoriler = favoriler.filter(function(cikarilacakId){
                return cikarilacakId !== tarif.id;
            });
        }else{
            favoriler.push(tarif.id);
        }
        favorileriKaydet(favoriler);
        favoriGorunumunuGuncelle(favoriButton,favoriler.includes(tarif.id));
    });
    let guncelFavoriler = favorileriOku();
    favoriGorunumunuGuncelle(favoriButton, guncelFavoriler.includes(tarif.id));
    kart.appendChild(baslik);
    kart.appendChild(favoriButton);
    kart.appendChild(tarifGorsel);
    kart.appendChild(tarifAciklama);
    kart.appendChild(tarifPorsiyonu);
    kart.appendChild(tarifSuresi);
    kart.appendChild(detayButton);
    kart.appendChild(detayKutusu);
    return kart;
}
function detayKutusuOlustur(tarif){
    const kutu = document.createElement("div");
    const malzemeBasligi = document.createElement("h3");
    const yapilisBasligi = document.createElement("h3");
    const sirasizListe = document.createElement("ul");
    const siraliListe = document.createElement("ol");
    malzemeBasligi.textContent = "Malzemeler";
    yapilisBasligi.textContent = "Yapılış";
    kutu.classList.add("tarif-detay");
    kutu.hidden = true;
    for(const malzeme of tarif.malzemeler){
        const malzemeOgesi = document.createElement("li");
        malzemeOgesi.textContent = malzeme;
        sirasizListe.appendChild(malzemeOgesi);
    }
    for(const adim of tarif.yapilis){
        const adimOgesi = document.createElement("li");
        adimOgesi.textContent = adim;
        siraliListe.appendChild(adimOgesi);
    }
    kutu.appendChild(malzemeBasligi);
    kutu.appendChild(sirasizListe);
    kutu.appendChild(yapilisBasligi);
    kutu.appendChild(siraliListe);
    return kutu;
}
function tarifleriGoster(liste){
    let listeUzunlugu = liste.length;
    const sonucBulunamadi = document.getElementById("sonuc-bulunamadi");
    if (listeUzunlugu === 0){
        sonucBulunamadi.hidden = false;
    }else{
        sonucBulunamadi.hidden = true;
    }
    const tarifListesi = document.getElementById("tarif-listesi");
     tarifListesi.textContent = "";
     for(const tarif of liste){
        const kart = tarifKartiOlustur(tarif);
        tarifListesi.appendChild(kart);
     }
}
const menuButonu = document.querySelector(".menu-butonu");
const nav = document.querySelector("nav");
if (menuButonu){
    menuButonu.addEventListener("click", function(){
       let acikMi = nav.classList.toggle("nav-acik"); 
       menuButonu.setAttribute("aria-expanded", acikMi);
       if(acikMi){
        menuButonu.setAttribute("aria-label", "Menüyü kapat");
       }else{
        menuButonu.setAttribute("aria-label", "Menüyü aç");
       }
    });
}
const kategoriSecme = document.getElementById("kategori-secme");
if(kategoriSecme){
    kategoriSecme.addEventListener("change", function(){
        tarifleriFiltrele();
    });
}
const tarifArama = document.getElementById("tarif-arama");
if(tarifArama){
    tarifArama.addEventListener("input", function(){
        tarifleriFiltrele();
    });
}
function tarifleriFiltrele(){
    let arananMetin = (tarifArama.value).toLocaleLowerCase("tr");
    let seciliKategori = kategoriSecme.value;
    const arananTarifler = tumTarifler.filter(function(tarif){
        let tarifinGercekAdi = (tarif.ad).toLocaleLowerCase("tr");
        let adUyuyor = tarifinGercekAdi.includes(arananMetin);
        let kategoriUyuyor = (seciliKategori === "tumu") || (seciliKategori === tarif.kategori);
        return adUyuyor && kategoriUyuyor;
    });
    tarifleriGoster(arananTarifler);
}
function favorileriOku(){
    const favoriIdler = JSON.parse(localStorage.getItem("favoriTarifler")) || [];
    return favoriIdler;
}
function favorileriKaydet(liste){
    localStorage.setItem("favoriTarifler", JSON.stringify(liste));
}
function favoriGorunumunuGuncelle(buton, favoriMi){
    if (favoriMi){
        buton.textContent = "Favorilerde";
    }else{
        buton.textContent = "Favoriye ekle";
    }
    buton.classList.toggle("favori-aktif",favoriMi);

}
const iletisimFormu = document.getElementById("iletisim-formu");
if(iletisimFormu){
    iletisimFormu.addEventListener("submit", function(olay){
        olay.preventDefault();
        const basariMesaji = document.querySelector(".basarili");
        basariMesaji.textContent = "";
        const adSoyadAlani = document.getElementById("ad-soyad");
        const adSoyad = adSoyadAlani.value.trim();
        const eMailAlani = document.getElementById("email");
        const eMail = eMailAlani.value.trim();
        const girilenMesajAlani = document.getElementById("mesaj");
        const girilenMesaj = girilenMesajAlani.value.trim();
        let formGecerliMi = true;
        if (adSoyad.length < 5){
            hataYaz(adSoyadAlani, "Ad soyad en az 5 karakter olmalı.");
            formGecerliMi = false;
        }else{
            hataYaz(adSoyadAlani, ""); 
        }
        if(eMail === ""){
            hataYaz(eMailAlani, "E-posta boş bırakılamaz.");
            formGecerliMi = false;
        }
        else if(!eMail.includes("@")){
            hataYaz(eMailAlani, "Geçerli bir e-posta adresi girin.");
            formGecerliMi = false;
        }else{
            hataYaz(eMailAlani, "");
        }
        if(girilenMesaj.length < 30){
            hataYaz(girilenMesajAlani, "Mesaj en az 30 karakter olmalı.");
            formGecerliMi = false;
        }else{
            hataYaz(girilenMesajAlani, "");
        }
        if(formGecerliMi){ 
            basariMesaji.textContent = "Mesajınız alındı, teşekkür ederiz!";
            iletisimFormu.reset();
        }
    });
    iletisimFormu.addEventListener("input", function(){
        document.querySelector(".basarili").textContent = "";
    });
}
function hataYaz(alan,mesaj){
    alan.nextElementSibling.textContent = mesaj;
}
const temaButonu = document.querySelector(".tema-butonu");
if(temaButonu){
    temaButonu.addEventListener("click", function(){
        const koyuMu = document.documentElement.classList.toggle("koyu-tema");
        if(koyuMu){
           localStorage.setItem("tema", "koyu"); 
        }else{
            localStorage.setItem("tema", "acik");
        }
        temaGorunumunuGuncelle(temaButonu, koyuMu);
    });
}
if(localStorage.getItem("tema") === "koyu"){
    document.documentElement.classList.add("koyu-tema");
    if(temaButonu){
        temaGorunumunuGuncelle(temaButonu, true);
    }
}
function temaGorunumunuGuncelle(buton, koyuMu){
    if(koyuMu){
        buton.textContent = "☀️";
        buton.setAttribute("aria-label", "Açık temaya geç");
    }else{
        buton.textContent = "🌙";
        buton.setAttribute("aria-label", "Koyu temaya geç");
    }
}