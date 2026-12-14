/* ============================================================
   MARKA AYARLARI: logonuzu ve reklamınızı buradan yönetin.
   Görselleri "marka" klasörüne koyup adlarını aşağıya yazın.
   Boş bıraktığınız alanlar uygulamada görünmez.
   ============================================================ */
window.MARKA = {
  ad: "Serkan Dinç Matematik",                 // Kurum ya da öğretmen adı (tarihin yanında ve PDF raporun altında görünür)
  logo: "marka/logo.png",               // ör. "marka/logo.png"  (PNG/SVG, şeffaf zemin önerilir, yüksekliği en az 128 px)
  logoKoyu: "",           // İsteğe bağlı: koyu tema için açık renkli logo, ör. "marka/logo-koyu.png"
  raporaEkle: true,       // Logoyu ve adı PDF gelişim raporuna ekle

  reklam: {
    goster: true,         // Reklamı göstermek için true yapın
    gorsel: "marka/logo.png",           // ör. "marka/reklam.jpg"
    genisGorsel: false,   // true: görsel tam genişlikte afiş olarak gösterilir (ör. 1200x300)
    baslik: "Serkan Dinç Matematik · Lise Matematiği 9–12 ve Mezun",           // ör. "LGS ve YKS hazırlık grupları başladı"
    metin: "Ders notları, yaprak testler, yazılı soruları ve eksik belirleme formları tek yerde. Sınıfını seç, dokümanı aç, indir.",            // ör. "Hafta sonu küçük gruplarla deneme ve soru çözümü."
    dugme: "Siteyi aç",      // Bağlantı düğmesinin yazısı
    link: "https://claude.ai/artifact/19S1ERQoqQiSMi8SXjQohC",             // ör. "https://ornek.com" ya da "https://wa.me/905xxxxxxxxx"
    yer: "ust",           // "ust": sekmelerin altında, "alt": sayfanın en altında
    kapatilabilir: true,  // true: kullanıcı × ile kapatabilir
    kapaliGun: 7,         // Kapatılınca kaç gün gizli kalsın
    raporMetni: "Eğitimde Dinç Adımlar, Aydınlık Yarınlar"        // İsteğe bağlı: PDF raporun en altına eklenecek kısa satır
  }
};
