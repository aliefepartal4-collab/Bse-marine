"use strict";

const WHATSAPP = "905362563371";
const urunHaritasi = new Map(window.URUNLER.map((u) => [u.id, u]));

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const waLink = (metin) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(metin)}`;

function ogren(anahtar) {
  try { return localStorage.getItem(anahtar); } catch { return null; }
}
function sakla(anahtar, deger) {
  try { localStorage.setItem(anahtar, deger); } catch { /* gizli sekme: kayıt olmadan devam */ }
}

/* ---- Katalog ---- */
let kategori = "tumu";

function filtrele() {
  const aranan = $("#ara").value.trim().toLocaleLowerCase("tr");
  let sayi = 0;
  $$(".urun").forEach((kart) => {
    const u = urunHaritasi.get(kart.dataset.id);
    const uyar = (kategori === "tumu" || u.kategori === kategori) && u.ad.toLocaleLowerCase("tr").includes(aranan);
    kart.hidden = !uyar;
    if (uyar) sayi += 1;
  });
  $("#sonuc").textContent = `${sayi} parça`;
  $("#bos").hidden = sayi > 0;
}

$("#kategoriler").innerHTML = window.KATEGORILER.map((k) =>
  `<button type="button" data-kategori="${k.id}" aria-pressed="${k.id === kategori}">${k.ad}</button>`).join("");

/* Düğme yazısı ve gidecek mesaj: tükendi / fiyatı yok / normal sipariş */
function siparis(u) {
  const ad = u.mesaj || u.ad;
  if (u.tukendi) return { yazi: "Gelince haber ver", mesaj: `${ad} stoğa gelince haber verir misiniz?` };
  if (u.fiyat === null) return { yazi: "WhatsApp'tan sor", mesaj: `${ad} fiyatı` };
  return { yazi: "WhatsApp Sipariş", mesaj: `${ad} siparişi` };
}

function etiket(u) {
  if (u.tukendi) return `<span class="etiket bitti">Tükendi</span>`;
  return u.fiyat === null ? "" : `<span class="etiket">Stokta</span>`;
}

$("#urunler").innerHTML = window.URUNLER.map((u) => `
  <li class="urun" data-id="${u.id}">
    ${etiket(u)}
    <button type="button" class="foto" aria-label="${u.ad} fotoğrafını büyüt">
      <img src="resimler/${u.foto}" alt="${u.ad}" loading="lazy" width="600" height="600">
    </button>
    <h3>${u.ad}</h3>
    ${u.not ? `<small>${u.not}</small>` : ""}
    <p class="fiyat${u.fiyat === null ? " sor" : ""}">${u.fiyat === null ? "Fiyat için sorun" : `${u.fiyat} TL`}</p>
    <a class="dugme yesil" data-wa="${siparis(u).mesaj}" aria-label="${u.ad}: ${siparis(u).yazi}" href="#">${siparis(u).yazi}</a>
  </li>`).join("");

/* Sıralama: kartların yerini değiştirir; fiyatı olmayanlar sona gider */
$("#sirala").addEventListener("change", (e) => {
  const yon = e.target.value;
  const sira = [...window.URUNLER];
  if (yon !== "site") {
    const deger = (u) => (u.fiyat === null ? Infinity : yon === "artan" ? u.fiyat : -u.fiyat);
    sira.sort((a, b) => deger(a) - deger(b));
  }
  const liste = $("#urunler");
  sira.forEach((u) => liste.append(liste.querySelector(`[data-id="${u.id}"]`)));
});

$("#kategoriler").addEventListener("click", (e) => {
  const dugme = e.target.closest("[data-kategori]");
  if (!dugme) return;
  kategori = dugme.dataset.kategori;
  $$("[data-kategori]").forEach((b) => b.setAttribute("aria-pressed", String(b === dugme)));
  filtrele();
});
$("#ara").addEventListener("input", filtrele);

/* ---- Fotoğraf büyütme ---- */
const buyutec = $("#buyutec");
$("#urunler").addEventListener("click", (e) => {
  const dugme = e.target.closest(".foto");
  if (!dugme) return;
  const foto = dugme.querySelector("img");
  $("#buyutec-foto").src = foto.src;
  $("#buyutec-foto").alt = foto.alt;
  buyutec.showModal();
});
$("#buyutec-kapat").addEventListener("click", () => buyutec.close());
buyutec.addEventListener("click", (e) => { if (e.target === buyutec) buyutec.close(); });

/* ---- Menü, tema, galeri, bağlantılar ---- */
const menu = $("#menu");
const menuDugme = $("#menu-dugme");
function menuyuAyarla(acik) {
  menu.classList.toggle("acik", acik);
  menuDugme.setAttribute("aria-expanded", String(acik));
}
menuDugme.addEventListener("click", () => menuyuAyarla(!menu.classList.contains("acik")));
document.addEventListener("click", (e) => {
  if (e.target.closest("#menu a") || !e.target.closest("#menu, #menu-dugme")) menuyuAyarla(false);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") menuyuAyarla(false); });

// Eski siteyle aynı kayıt ("theme": dark / light), ziyaretçinin seçimi korunur.
const kayitliTema = ogren("theme");
const koyuTercih = window.matchMedia("(prefers-color-scheme: dark)").matches;
const koyuMu = kayitliTema ? kayitliTema === "dark" : koyuTercih;
document.documentElement.dataset.tema = koyuMu ? "koyu" : "acik";
$("#tema").addEventListener("click", () => {
  const koyu = document.documentElement.dataset.tema !== "koyu";
  document.documentElement.dataset.tema = koyu ? "koyu" : "acik";
  sakla("theme", koyu ? "dark" : "light");
});

$$("[data-foto]").forEach((b) => b.addEventListener("click", () => {
  $("#buyuk").src = b.dataset.foto;
  $$("[data-foto]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
}));

$$("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.target = "_blank";
  a.rel = "noopener";
});

filtrele();
