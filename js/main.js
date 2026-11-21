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
    const tarifGorsel = document.createElement("img");
    const tarifAciklama = document.createElement("p");
    const tarifPorsiyonu = document.createElement("p");
    const tarifSuresi = document.createElement("p");
    baslik.textContent = tarif.ad;
    tarifGorsel.src = tarif.gorsel;
    tarifGorsel.alt = tarif.gorselAlt;
    tarifAciklama.textContent = tarif.aciklama;
    tarifPorsiyonu.textContent = "Porsiyon: " + tarif.porsiyon;
    tarifSuresi.textContent = "Süre: " + tarif.sure;
    kart.classList.add("tarif-karti");
    baslik.classList.add("tarif-basligi");
    tarifGorsel.classList.add("tarif-gorseli");
    tarifAciklama.classList.add("tarif-aciklamasi");
    tarifPorsiyonu.classList.add("tarif-porsiyonu");
    tarifSuresi.classList.add("tarif-suresi");
    kart.appendChild(baslik);
    kart.appendChild(tarifGorsel);
    kart.appendChild(tarifAciklama);
    kart.appendChild(tarifPorsiyonu);
    kart.appendChild(tarifSuresi);
    return kart;
}
function tarifleriGoster(liste){
    const tarifListesi = document.getElementById("tarif-listesi");
     tarifListesi.textContent = "";
     for(const tarif of liste){
        const kart = tarifKartiOlustur(tarif);
        tarifListesi.appendChild(kart);
     }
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
        let asilMetin = (tarif.ad).toLocaleLowerCase("tr");
        let adUyuyor = asilMetin.includes(arananMetin);
        let kategoriUyuyor = (seciliKategori === "tumu") || (seciliKategori === tarif.kategori);
        return adUyuyor && kategoriUyuyor;
    });
    tarifleriGoster(arananTarifler);
}