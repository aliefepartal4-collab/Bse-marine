// Ürün eklemek ya da fiyat değiştirmek için yalnız bu listeyi düzenleyin.
// foto: resimler klasöründeki dosya adı (büyük/küçük harf ve boşluklar aynen yazılmalı).
// Biten ürün için satıra  tukendi: true  ekleyin.
// fiyat: null olan üründe "Fiyat için sorun" görünür.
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
  { id: "ayna", ad: "Ayna", fiyat: 1000, kategori: "govde", foto: "ayna.jpg" },
  { id: "bot-pompasi", ad: "Bot Pompası", fiyat: 800, kategori: "pompa", foto: "bot pompası.jpg" },
  { id: "halat-on", ad: "Halat Aparatı Ön", fiyat: 300, kategori: "aparat", foto: "halat aparatı ön.jpg" },
  { id: "halat-yan", ad: "Halat Aparatı Yan", fiyat: 200, kategori: "aparat", foto: "halat aparatı yan.jpg" },
  { id: "ip-beyaz", ad: "İp Aparatı Beyaz", fiyat: 120, kategori: "aparat", foto: "ip aparatı beyaz.jpg" },
  { id: "ip-siyah", ad: "İp Aparatı Siyah", fiyat: 120, kategori: "aparat", foto: "ip aparatı.jpg" },
  { id: "el-beyaz", ad: "El Tutamağı Beyaz", fiyat: 250, kategori: "aparat", foto: "kol aparatı.jpg" },
  { id: "el-siyah", ad: "El Tutamağı Siyah", fiyat: 250, kategori: "aparat", foto: "kol 2 (1).jpg" },
  { id: "iskarmoz-yuvarlak", ad: "Iskarmoz Siyah Yuvarlak", fiyat: 500, kategori: "kurek", foto: "kürek tutma aparatı.jpg" },
  { id: "iskarmoz-duz", ad: "Iskarmoz Siyah Düz", fiyat: 500, kategori: "kurek", foto: "kürek tutma aparatı 2.jpg" },
  { id: "motor-arka", ad: "Motor Aparatı Arka", fiyat: 200, kategori: "aparat", foto: "motor aparatı arka.jpg" },
  { id: "motor-on", ad: "Motor Aparatı Ön", fiyat: 200, kategori: "aparat", foto: "motor aparatı ön.jpg" },
  { id: "pompa-uzun", ad: "Pompa Ucu Uzun", fiyat: 100, kategori: "pompa", foto: "pompa ucu uzun.jpg" },
  { id: "pompa-kisa", ad: "Pompa Ucu Kısa", fiyat: 100, kategori: "pompa", foto: "popma ucu kısa.jpg" },
  { id: "tapa-kizakli", ad: "Tahliye Tapası Kızaklı", fiyat: 300, kategori: "tapa", foto: "taliye tıpası.jpg" },
  { id: "kurek", ad: "Kürek Takımı", fiyat: 1250, kategori: "kurek", foto: "kürek.jpg" },
  { id: "alt-taban", ad: "Alüminyum Alt Taban", fiyat: 2500, kategori: "govde", not: "ölçüye göre fiyat degişmektedir", foto: "aliniyum alt taban.jpg.jpeg" },
  { id: "usturmac", ad: "bot zırh usturmaç 1 metre", fiyat: 250, kategori: "govde", mesaj: "Bot Zırh Usturmaç 1 Metre", foto: "bot usturmaç lastıgi .jpg.jpeg" },
  { id: "tapa-yuvarlak", ad: "Tahliye Tapası Yuvarlak", fiyat: 300, kategori: "tapa", foto: "yuvarlak tapa.jpg.jpeg" },
  { id: "oturma-tahtasi", ad: "Oturma tahtası", fiyat: 600, kategori: "govde", mesaj: "Oturma Tahtası", foto: "oturma tahtası.jpg.jpeg" },

  // Fiyatı henüz girilmemiş parçalar
  { id: "valf-beyaz", ad: "Valf Beyaz", fiyat: null, kategori: "pompa", foto: "valf beyaz .jpg" },
  { id: "valf-siyah", ad: "Valf Siyah", fiyat: null, kategori: "pompa", foto: "valf siyah.jpg" },
  { id: "tup-ucu", ad: "Tüp Ucu", fiyat: null, kategori: "govde", foto: "tüp ucu.jpg" },
  { id: "taban-tutacagi", ad: "Taban Tahta Tutacağı", fiyat: null, kategori: "govde", foto: "taban tahta tutacağı.jpg" },
  { id: "yan-tutamac", ad: "Yan Uzun Tutamaç", fiyat: null, kategori: "aparat", foto: "yan uzun tutamaç.jpg" },
];
