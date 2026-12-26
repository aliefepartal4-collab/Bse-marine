// Ürün eklemek ya da çıkarmak için yalnız bu listeyi düzenleyin.
// foto: resimler klasöründeki dosya adı (büyük/küçük harf ve boşluklar aynen yazılmalı).
// Biten ürün için satıra  tukendi: true  ekleyin.
// sor: true olan parçada "Stokta" etiketi yerine "WhatsApp'tan sor" düğmesi görünür.
// mesaj: WhatsApp'a ürün adından farklı bir yazı gidecekse.
window.KATEGORILER = [
  { id: "tumu", ad: "Tümü" },
  { id: "pompa", ad: "Pompa ve valf" },
  { id: "aparat", ad: "Aparat ve tutamak" },
  { id: "kurek", ad: "Kürek ve ıskarmoz" },
  { id: "tapa", ad: "Tapa" },
  { id: "govde", ad: "Gövde ve taban" },
];

window.URUNLER = [
  { id: "ayna", ad: "Ayna", kategori: "govde", foto: "ayna.jpg" },
  { id: "bot-pompasi", ad: "Bot Pompası", kategori: "pompa", foto: "bot pompası.jpg" },
  { id: "halat-on", ad: "Halat Aparatı Ön", kategori: "aparat", foto: "halat aparatı ön.jpg" },
  { id: "halat-yan", ad: "Halat Aparatı Yan", kategori: "aparat", foto: "halat aparatı yan.jpg" },
  { id: "ip-beyaz", ad: "İp Aparatı Beyaz", kategori: "aparat", foto: "ip aparatı beyaz.jpg" },
  { id: "ip-siyah", ad: "İp Aparatı Siyah", kategori: "aparat", foto: "ip aparatı.jpg" },
  { id: "el-beyaz", ad: "El Tutamağı Beyaz", kategori: "aparat", foto: "kol aparatı.jpg" },
  { id: "el-siyah", ad: "El Tutamağı Siyah", kategori: "aparat", foto: "kol 2 (1).jpg" },
  { id: "iskarmoz-yuvarlak", ad: "Iskarmoz Siyah Yuvarlak", kategori: "kurek", foto: "kürek tutma aparatı.jpg" },
  { id: "iskarmoz-duz", ad: "Iskarmoz Siyah Düz", kategori: "kurek", foto: "kürek tutma aparatı 2.jpg" },
  { id: "motor-arka", ad: "Motor Aparatı Arka", kategori: "aparat", foto: "motor aparatı arka.jpg" },
  { id: "motor-on", ad: "Motor Aparatı Ön", kategori: "aparat", foto: "motor aparatı ön.jpg" },
  { id: "pompa-uzun", ad: "Pompa Ucu Uzun", kategori: "pompa", foto: "pompa ucu uzun.jpg" },
  { id: "pompa-kisa", ad: "Pompa Ucu Kısa", kategori: "pompa", foto: "popma ucu kısa.jpg" },
  { id: "tapa-kizakli", ad: "Tahliye Tapası Kızaklı", kategori: "tapa", foto: "taliye tıpası.jpg" },
  { id: "kurek", ad: "Kürek Takımı", kategori: "kurek", foto: "kürek.jpg" },
  { id: "alt-taban", ad: "Alüminyum Alt Taban", kategori: "govde", not: "ölçüye göre fiyat degişmektedir", foto: "aliniyum alt taban.jpg.jpeg" },
  { id: "usturmac", ad: "bot zırh usturmaç 1 metre", kategori: "govde", mesaj: "Bot Zırh Usturmaç 1 Metre", foto: "bot usturmaç lastıgi .jpg.jpeg" },
  { id: "tapa-yuvarlak", ad: "Tahliye Tapası Yuvarlak", kategori: "tapa", foto: "yuvarlak tapa.jpg.jpeg" },
  { id: "oturma-tahtasi", ad: "Oturma tahtası", kategori: "govde", mesaj: "Oturma Tahtası", foto: "oturma tahtası.jpg.jpeg" },

  // Stok durumu henüz belirtilmemiş parçalar
  { id: "valf-beyaz", ad: "Valf Beyaz", sor: true, kategori: "pompa", foto: "valf beyaz .jpg" },
  { id: "valf-siyah", ad: "Valf Siyah", sor: true, kategori: "pompa", foto: "valf siyah.jpg" },
  { id: "tup-ucu", ad: "Tüp Ucu", sor: true, kategori: "govde", foto: "tüp ucu.jpg" },
  { id: "taban-tutacagi", ad: "Taban Tahta Tutacağı", sor: true, kategori: "govde", foto: "taban tahta tutacağı.jpg" },
  { id: "yan-tutamac", ad: "Yan Uzun Tutamaç", sor: true, kategori: "aparat", foto: "yan uzun tutamaç.jpg" },
];
