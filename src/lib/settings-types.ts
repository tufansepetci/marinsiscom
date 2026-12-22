export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  shortLabel: string;
  tag: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  fxMode?: "ocean" | "radar" | "horizon";
}

export interface TestimonialItem {
  author: string;
  role: string;
  text: string;
}

export interface SiteSettingsData {
  siteTitle: string;
  tagline: string;
  companyName: string;
  authorityLabel: string;
  authorityNumber: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  workingHours: string;
  instagram: string;
  facebook: string;
  logoLight: string;
  logoDark: string;
  brandPrimary: string;
  brandAccent: string;
  brandDark: string;
  brandSurface: string;
  showPublicPrices: boolean;
  showCookieBanner: boolean;
  heroSlides: HeroSlide[];
  testimonials: TestimonialItem[];
  kvkkHtml: string;
  cookiePolicyHtml: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettingsData = {
  siteTitle: "Marinsis — Marine Electronic Systems",
  tagline: "Motoryat, Yelkenli, Gulet ve Superbot Elektronik Çözümleri",
  companyName: "Marinsis By BilCELL",
  authorityLabel: "Yetkili Marine Elektronik Servisi",
  authorityNumber: "BODRUM • EST. 2000",
  phone: "+90 252 316 16 06",
  whatsapp: "902523161606",
  email: "info@marinsis.com",
  address: "Eskiçeşme Mah. Turgutreis Cad. No:239/F1 Bodrum / Muğla",
  workingHours: "Pzt – Cmt: 09:00 – 18:30",
  instagram: "https://www.instagram.com/marinsiselectronics/",
  facebook: "https://www.facebook.com/Marinsis-Marine-Electronic-Systems-729500794512254",
  logoLight: "/uploads/marinsis/2020/07/marinsis-logo-1.png",
  logoDark: "/uploads/marinsis/2020/07/marinsis_bodrum_footer_logo.svg",
  brandPrimary: "#ED2B2E",
  brandAccent: "#0EA5E9",
  brandDark: "#0B111A",
  brandSurface: "#F7F8FA",
  showPublicPrices: false,
  showCookieBanner: true,
  heroSlides: [
    {
      id: "slide-marine-ses",
      badge: "MARİNE SES SİSTEMLERİ · JL AUDIO & ROCKFORD",
      title: "Güvertede Konser Netliğinde Marine Ses Mimarisi",
      subtitle:
        "Tuzlu su ve UV'ye tam dayanıklı JL Audio M6, Rockford Fosgate Element Ready ve DSP kalibrasyonlu çok bölgeli yat ses sistemleriyle her koyda kusursuz akustik.",
      image: "/uploads/marinsis/hero/hero-01-marine-ses.jpg",
      shortLabel: "Marine Ses",
      tag: "JL Audio & Rockford",
      ctaLabel: "Ses Sistemi Teklifi",
      ctaHref: "/teklif-al?system=Marine%20Ses%20Sistemi",
      secondaryLabel: "Ses Ürünleri",
      secondaryHref: "/urunler?category=Marine%20Ses%20Sistemleri",
      fxMode: "ocean",
    },
    {
      id: "slide-yat-otomasyon",
      badge: "AKILLI YAT OTOMASYONU · CONTROL4 & CRESTRON",
      title: "Tek Dokunuşla Işık, Perde, Klima ve Medya Kontrolü",
      subtitle:
        "Control4 CORE-5 ve Crestron CP4N ile motoryat ve süperyatınızın tüm aydınlatma, motorlu perde, panjur, iklimlendirme ve eğlence senaryoları tek ekranda.",
      image: "/uploads/marinsis/hero/hero-02-yat-otomasyon.jpg",
      shortLabel: "Yat Otomasyonu",
      tag: "Control4 & Crestron",
      ctaLabel: "Otomasyon Keşfi",
      ctaHref: "/teklif-al?system=Control4%20ve%20Crestron%20Yat%20Otomasyonu",
      secondaryLabel: "Otomasyon Çözümleri",
      secondaryHref: "/hizmetlerimiz/otomasyon-sistemleri",
      fxMode: "horizon",
    },
    {
      id: "slide-zayif-akim",
      badge: "TEKNE ZAYIF AKIM & NMEA 2000 MÜHENDİSLİĞİ",
      title: "Sıfırdan Marin Standartlı Zayıf Akım & Ağ Altyapısı",
      subtitle:
        "BilCELL × Marinsis 25+ yıllık tecrübesiyle etiketli marin kablolama, NMEA 2000 omurga, fiber optik data rack ve Victron enerji izleme mimarisi.",
      image: "/uploads/marinsis/hero/hero-03-zayif-akim-nmea.jpg",
      shortLabel: "Zayıf Akım & Ağ",
      tag: "NMEA 2000 & Rack",
      ctaLabel: "Altyapı Projelendir",
      ctaHref: "/teklif-al?system=Tekne%20Zay%C4%B1f%20Ak%C4%B1m%20ve%20NMEA%202000",
      secondaryLabel: "Tüm Hizmetler",
      secondaryHref: "/hizmetlerimiz",
      fxMode: "radar",
    },
    {
      id: "slide-multimedya-tv",
      badge: "MULTİMEDYA, GİZLİ AYNA TV & KABİN SİNEMASI",
      title: "Kabinlerde Görünmez Teknoloji: Gizli Ayna TV & Medya",
      subtitle:
        "Kapalıyken şık bir ayna, açıldığında 4K sinema deneyimi. Motorlu TV asansörleri, merkezi Apple TV/IPTV dağıtımı ve gömme tavan akustiği.",
      image: "/uploads/marinsis/hero/hero-04-multimedya-ayna-tv.jpg",
      shortLabel: "Multimedya & TV",
      tag: "Gizli Ayna TV",
      ctaLabel: "Multimedya Teklifi",
      ctaHref: "/teklif-al?system=Yat%20TV%20ve%20Multimedya",
      secondaryLabel: "Multimedya Hizmeti",
      secondaryHref: "/hizmetlerimiz/multimedia-ses-data-sistemleri",
      fxMode: "horizon",
    },
    {
      id: "slide-seyir-kopruustu",
      badge: "SEYİR & CAM KÖPRÜÜSTÜ · SIMRAD & AXIOM",
      title: "Gece ve Açık Denizde Tam Hakimiyet: Cam Köprüüstü",
      subtitle:
        "Simrad NSO/NSS evo3S, Raymarine Axiom 2 Pro, HALO radar ve otopilot sistemleriyle Ferretti, Azimut ve motoryatlarda üst düzey seyir güvenliği.",
      image: "/uploads/marinsis/hero/hero-05-seyir-kopruustu.jpg",
      shortLabel: "Seyir & Köprüüstü",
      tag: "Simrad & Axiom",
      ctaLabel: "Köprüüstü Teklifi",
      ctaHref: "/teklif-al?system=Seyir%20ve%20K%C3%B6pr%C3%BC%C3%BCst%C3%BC",
      secondaryLabel: "Simrad Kataloğu",
      secondaryHref: "/urunler?brand=Simrad",
      fxMode: "radar",
    },
    {
      id: "slide-yelken-bg",
      badge: "YELKEN ELEKTRONİĞİ · B&G ZEUS³S & H5000",
      title: "Beneteau, Dufour & Lagoon İçin B&G Yelken Zekâsı",
      subtitle:
        "Hassas rüzgar sensörleri, yarış ve gezi otopilotları, çift dümen ekranları ve deniz testi kalibrasyonuyla rüzgârı en verimli rotaya çevirin.",
      image: "/uploads/marinsis/hero/hero-06-yelken-bg.jpg",
      shortLabel: "Yelken & B&G",
      tag: "Zeus³S & H5000",
      ctaLabel: "Yelken Paketi İste",
      ctaHref: "/teklif-al?system=B%26G%20Yelken%20Elektroni%C4%9Fi",
      secondaryLabel: "B&G Ekipmanları",
      secondaryHref: "/urunler?brand=B%26G",
      fxMode: "ocean",
    },
    {
      id: "slide-flir-axis",
      badge: "TERMAL GECE GÖRÜŞ & MARİNE IP KAMERA",
      title: "FLIR Termal & Axis 316L Paslanmaz Güvenlik Gözü",
      subtitle:
        "Zifiri karanlıkta şamandıra ve tekneleri gören gyro-stabilize FLIR M364C termal kameralar ile makine dairesi ve güverte için Axis 316L IP kameralar.",
      image: "/uploads/marinsis/hero/hero-07-flir-kamera-guvenlik.jpg",
      shortLabel: "FLIR & Kamera",
      tag: "Termal & Axis 316L",
      ctaLabel: "Kamera Keşfi İste",
      ctaHref: "/teklif-al?system=FLIR%20ve%20Axis%20Kamera%20Sistemi",
      secondaryLabel: "Kamera Ürünleri",
      secondaryHref: "/urunler?category=Termal%20%26%20G%C3%BCvenlik%20Kameras%C4%B1",
      fxMode: "radar",
    },
    {
      id: "slide-alarm-yangin",
      badge: "TEKNE ALARMI, SİNTİNE & YANGIN ALGILAMA",
      title: "Tekneniz Marinadayken Bile 7/24 Cebinizde Güvende",
      subtitle:
        "Çift SIM 4G yedekli Ajax akıllı tekne alarmı, sintine su yükselmesi, sahil elektrik kesintisi ve makine dairesi yangın algılama anında telefonunuzda.",
      image: "/uploads/marinsis/hero/hero-08-alarm-yangin.jpg",
      shortLabel: "Alarm & Yangın",
      tag: "Ajax 4G & Sintine",
      ctaLabel: "Güvenlik Teklifi",
      ctaHref: "/teklif-al?system=Ajax%20Tekne%20Alarm%C4%B1%20ve%20Yang%C4%B1n",
      secondaryLabel: "Güvenlik Çözümleri",
      secondaryHref: "/hizmetlerimiz/yangin-kamera-ve-alarm-sistemleri",
      fxMode: "horizon",
    },
    {
      id: "slide-starlink-net",
      badge: "DENİZDE KESİNTİSİZ İNTERNET · STARLINK & 5G",
      title: "Ege Koylarında ve Açık Denizde Kopmayan Fiber Hızı",
      subtitle:
        "Starlink Maritime düz uydu anteni, Peplink MAX BR2 Pro 5G Dual-WAN router ve misafir/mürettebat izole Wi-Fi 6 ağı ile teknenizde kesintisiz bağlantı.",
      image: "/uploads/marinsis/hero/hero-09-starlink-internet.jpg",
      shortLabel: "Starlink & Wi-Fi",
      tag: "Peplink 5G & Uydu",
      ctaLabel: "İnternet Kurulumu",
      ctaHref: "/teklif-al?system=Starlink%20Maritime%20ve%20Peplink%205G",
      secondaryLabel: "Uydu & Data",
      secondaryHref: "/urunler?category=Deniz%20%C4%B0nterneti%20%26%20Uydu",
      fxMode: "ocean",
    },
    {
      id: "slide-hifi-salon",
      badge: "ODYOFİL SALON HI-FI · MARANTZ · YAMAHA · DALI",
      title: "Yat Salonunuzda Referans Sınıfı Hi-Fi & Ev Sineması",
      subtitle:
        "Marantz CINEMA, Denon AVR-X, Yamaha MusicCast çok odalı rack amfiler ve DALI Phantom gömme hoparlörlerle titreşimsiz, sıcak ve kristal netliğinde ses.",
      image: "/uploads/marinsis/hero/hero-10-hifi-yamaha-marantz.jpg",
      shortLabel: "Salon Hi-Fi",
      tag: "Marantz & Yamaha",
      ctaLabel: "Hi-Fi Projesi İste",
      ctaHref: "/teklif-al?system=Marantz%20Yamaha%20DALI%20Salon%20Hi-Fi",
      secondaryLabel: "Ses Kataloğu",
      secondaryHref: "/urunler?category=Marine%20Ses%20Sistemleri",
      fxMode: "horizon",
    },
    {
      id: "slide-balikcilik-sonar",
      badge: "BALIKÇILIK & 3D SONAR · LOWRANCE & AIRMAR",
      title: "Derin Suları 3D Netliğinde Okuyan Profesyonel Sonar",
      subtitle:
        "Lowrance HDS PRO, ActiveTarget 2 canlı sonar ve Airmar CHIRP karina altı transducer montajıyla sportif balıkçılıkta hedefi milimetrik görün.",
      image: "/uploads/marinsis/hero/hero-11-balikcilik-sonar.jpg",
      shortLabel: "Balıkçılık & Sonar",
      tag: "Lowrance & Airmar",
      ctaLabel: "Sonar Keşfi İste",
      ctaHref: "/teklif-al?system=Bal%C4%B1k%C3%A7%C4%B1l%C4%B1k%20ve%203D%20Sonar",
      secondaryLabel: "Lowrance Ürünleri",
      secondaryHref: "/urunler?brand=Lowrance",
      fxMode: "radar",
    },
    {
      id: "slide-ege-marina-refit",
      badge: "MARİNSİS × BİLCELL · 7/24 EGE MARİNA & REFİT",
      title: "Yalıkavak, Bodrum, Turunç & Göcek'te 7/24 Yanınızdayız",
      subtitle:
        "70m M/Y JOY ve 44m Almasarrah referanslarıyla yat sahipleri, kaptanlar, miçolar ve konsiyerj firmalarına 18 marinada aynı gün mobil mühendislik desteği.",
      image: "/uploads/marinsis/hero/hero-12-superyat-refit-servis.jpg",
      shortLabel: "7/24 Marina & Refit",
      tag: "18 Marina · 215+ Proje",
      ctaLabel: "Kaptan & Konsiyerj",
      ctaHref: "/kaptan-ve-konsiyerj",
      secondaryLabel: "Referans Projeler",
      secondaryHref: "/projelerimiz",
      fxMode: "ocean",
    },
  ],
  testimonials: [],
  kvkkHtml: "",
  cookiePolicyHtml: "",
};
