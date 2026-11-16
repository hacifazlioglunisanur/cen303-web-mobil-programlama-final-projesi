async function tarifleriYukle(){
    const hataMesaji = document.getElementById("hata-mesaji");
    const yukleniyorMesaji = document.getElementById("yukleniyor-mesaji");
    try{
        const yanit = await fetch("data.json");
        if (!yanit.ok){
            throw new Error("data.json'dan yanıt alınamadı");
        }
        const tarifler = await yanit.json();
        const tarifListesi = document.getElementById("tarif-listesi");
        for(const tarif of tarifler){
            const kart = tarifKartiOlustur(tarif);
            tarifListesi.appendChild(kart);
        }
    }catch(hata){
        console.error("Tarifler yüklenemedi:", hata);
        hataMesaji.hidden = false;
    }finally{
        yukleniyorMesaji.hidden = true;
    }
}
tarifleriYukle();

function tarifKartiOlustur(tarif){
    const kart = document.createElement("article");
    const baslik = document.createElement("h2");
    const tarifGorsel = document.createElement("img");
    const tarifAciklama = document.createElement("p");
    baslik.textContent = tarif.ad;
    tarifGorsel.src = tarif.gorsel;
    tarifGorsel.alt = tarif.gorselAlt;
    tarifAciklama.textContent = tarif.aciklama;
    kart.appendChild(baslik);
    kart.appendChild(tarifGorsel);
    kart.appendChild(tarifAciklama);
    return kart;
}