import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "../src/db/schema";

const url = process.env.TURSO_DATABASE_URL || "file:./local.db";
const authToken = process.env.TURSO_AUTH_TOKEN || undefined;

const client = createClient({ url, authToken });
const db = drizzle(client, { schema });

interface ExpandedProductSeed {
  title: string;
  slug: string;
  sku: string;
  brand: string;
  primaryCategory: string;
  categories: string[];
  shortDescription: string;
  descriptionHtml: string;
  specs: Array<{ label: string; value: string }>;
  coverImage: string;
  featured?: number;
}

const IMG = {
  audio: "/uploads/marinsis/2021/12/ses-sistemi-top-marinsis-bodrum.jpg",
  audioDeck: "/uploads/marinsis/2021/12/ses-sistemleri-tekne-yat-bodrum.png",
  control4: "/uploads/marinsis/2021/12/control4-marinsis-bodrum-1.jpeg",
  automation: "/uploads/marinsis/2021/12/control4-marinsis-bodrum.jpeg",
  tv: "/uploads/marinsis/2021/12/ayna-tv-yat-tekne-bodrum-servis.jpeg",
  multimedia: "/uploads/marinsis/2021/12/yat-tekne-tv-sistemleri.jpeg",
  flir: "/uploads/marinsis/2021/10/flir.png",
  yachtNight: "/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg",
  cruise: "/uploads/marinsis/2021/10/bodrum-yolcu-gemisi-cruise-ship-scaled.jpg",
  electronics: "/uploads/marinsis/2021/12/marinsis-elektronik-sistemler.jpeg",
  simrad: "/uploads/marinsis/2021/11/simradnssevo3s.webp",
  bg: "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp",
  radar: "/uploads/marinsis/2021/11/simradr3016radardisplay.png",
};

export const EXPANDED_MARINE_PRODUCTS: ExpandedProductSeed[] = [
  // ROCKFORD FOSGATE (4)
  {
    title: 'Rockford Fosgate M2-8B Color Optix 8" Marine Hoparlör',
    slug: "rockford-fosgate-m2-8b-color-optix-8-marine-hoparlor",
    sku: "RF-M2-8B",
    brand: "Rockford Fosgate",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Rockford Fosgate", "Güverte Hoparlörü"],
    shortDescription: "Element Ready™ IP67 su, tuz ve UV dayanımlı, Color Optix™ RGB LED aydınlatmalı yüksek güçlü 8 inç koaksiyel marine hoparlör.",
    descriptionHtml: "<p><strong>Rockford Fosgate M2-8B</strong>, motoryat ve sürat teknelerinin açık güverte ve flybridge alanları için tasarlanmış <strong>Element Ready™</strong> serisi üst düzey 8 inç koaksiyel marine hoparlördür. IP67 koruma sınıfı, entegre RGB Color Optix™ LED aydınlatması ve 250W RMS / 1000W Peak gücüyle denizde kristal netliğinde ses sunar.</p>",
    specs: [
      { label: "Marka", value: "Rockford Fosgate" },
      { label: "Güç", value: "250W RMS / 1000W Peak" },
      { label: "Koruma", value: "IP67 Element Ready™ (Tuz & UV)" },
      { label: "Montaj & Servis", value: "Marinsis Bodrum & Ege Marinaları" },
    ],
    coverImage: IMG.audio,
    featured: 1,
  },
  {
    title: 'Rockford Fosgate M2-10S4B 10" Marine Subwoofer',
    slug: "rockford-fosgate-m2-10s4b-10-marine-subwoofer",
    sku: "RF-M2-10S4B",
    brand: "Rockford Fosgate",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Rockford Fosgate", "Subwoofer"],
    shortDescription: "Açık güverte ve kokpit uygulamaları için 400W RMS gücünde, Color Optix™ LED'li 10 inç Infinite-Baffle marine subwoofer.",
    descriptionHtml: "<p><strong>Rockford Fosgate M2-10S4B</strong>, kabinsiz (Infinite Baffle) montaj için optimize edilmiş derin bas performanslı 10 inç marine subwooferdır. Tuzlu su korozyonuna karşı tam korumalıdır.</p>",
    specs: [
      { label: "Marka", value: "Rockford Fosgate" },
      { label: "Çap & Güç", value: '10" · 400W RMS / 1600W Peak' },
      { label: "Özellik", value: "Color Optix™ RGB LED · IP67" },
    ],
    coverImage: IMG.audioDeck,
  },
  {
    title: "Rockford Fosgate M5-1500X5 5 Kanal Element Ready Marine Amfi",
    slug: "rockford-fosgate-m5-1500x5-5-kanal-marine-amfi",
    sku: "RF-M5-1500X5",
    brand: "Rockford Fosgate",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Rockford Fosgate", "Marine Amfi"],
    shortDescription: "IPX6 su korumalı, 1500W dinamik çıkışlı 5 kanallı profesyonel tekne ve yat amfisi.",
    descriptionHtml: "<p><strong>Rockford Fosgate M5-1500X5</strong>, 4 hoparlör + 1 subwoofer kanalını tek kompakt gövdede süren, IPX6 su sızdırmazlık sertifikalı amiral marine amfisidir.</p>",
    specs: [
      { label: "Marka", value: "Rockford Fosgate" },
      { label: "Kanal & Güç", value: "5 Kanal · 1500W Dynamic" },
      { label: "Koruma", value: "IPX6 Element Ready™" },
    ],
    coverImage: IMG.audio,
  },
  {
    title: "Rockford Fosgate PMX-8BB Hideaway Marine Medya Ünitesi & PMX-HTML",
    slug: "rockford-fosgate-pmx-8bb-hideaway-marine-medya-unitesi",
    sku: "RF-PMX-8BB",
    brand: "Rockford Fosgate",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Rockford Fosgate", "Medya Ünitesi"],
    shortDescription: "4 bölgeli bağımsız ses kontrolü ve PMX-HTML ile Simrad/Raymarine chartplotter ekranlarından doğrudan yönetilebilen gizli marine ana ünite.",
    descriptionHtml: "<p><strong>PMX-8BB</strong>, teknede 4 farklı bölgeyi (Salon, Kokpit, Flybridge, Baş Güverte) bağımsız kontrol eder; NMEA 2000 ve PMX-HTML üzerinden köprüüstü ekranlarına tam entegre olur.</p>",
    specs: [
      { label: "Marka", value: "Rockford Fosgate" },
      { label: "Bölge Kontrolü", value: "4 Bağımsız Bölge · Bluetooth / AUX / USB" },
      { label: "Entegrasyon", value: "NMEA 2000 & MFD HTML5 Kontrol" },
    ],
    coverImage: IMG.audioDeck,
  },

  // CONTROL4 (4)
  {
    title: "Control4 CORE-5 Flagship Yat Otomasyon Kontrolcüsü",
    slug: "control4-core-5-yat-otomasyon-kontrolcusu",
    sku: "C4-CORE5",
    brand: "Control4",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Control4", "Akıllı Yat Kontrolü"],
    shortDescription: "Superyat ve motoryatlar için aydınlatma, klima, perde/panjur, güvenlik ve yüksek çözünürlüklü çok bölgeli ses/TV kontrol merkezi.",
    descriptionHtml: "<p><strong>Control4 CORE-5</strong>, lüks yat ve superyatların tüm aydınlatma, iklimlendirme, motorlu perde/panjur, AV dağıtım ve güvenlik sistemlerini tek dokunuşta birleştiren amiral otomasyon işlemcisidir. Marinsis Bodrum ekibi tarafından Didim D-Marin M/Y Aresya ve S/Y Ashleyrose 110 gibi referanslarda başarıyla uygulanmıştır.</p>",
    specs: [
      { label: "Marka", value: "Control4" },
      { label: "Ses Çıkışı", value: "Yüksek Çözünürlüklü Çok Bölgeli Streaming" },
      { label: "Arayüz", value: "IP, RS-232, IR, Zigbee, Röle & Kontak" },
    ],
    coverImage: IMG.control4,
    featured: 1,
  },
  {
    title: 'Control4 T4 Series 10" Duvar Tipi Dokunmatik Yat Paneli',
    slug: "control4-t4-series-10-dokunmatik-yat-paneli",
    sku: "C4-T4-10",
    brand: "Control4",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Control4", "Dokunmatik Panel"],
    shortDescription: "Kabin ve salon duvarlarına gömülü şık 10 inç HD dokunmatik ekran; intercom, kamera izleme, perde, ışık ve müzik kontrolü.",
    descriptionHtml: "<p><strong>Control4 T4 10&quot;</strong>, yat iç mekan mimarisine tam uyum sağlayan ultra ince çerçeveli HD dokunmatik kontrol ekranıdır. Kabinler arası intercom ve IP kamera canlı önizleme destekler.</p>",
    specs: [
      { label: "Marka", value: "Control4" },
      { label: "Ekran", value: '10" 1920×1200 IPS Kapasitif Dokunmatik' },
      { label: "Besleme", value: "PoE+ Ethernet / Wi-Fi" },
    ],
    coverImage: IMG.automation,
  },
  {
    title: "Control4 Halo Touch Alüminyum Akıllı Yat Kumandası",
    slug: "control4-halo-touch-akilli-yat-kumandasi",
    sku: "C4-HALO-TOUCH",
    brand: "Control4",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Control4", "Kumanda"],
    shortDescription: "Fırçalanmış alüminyum gövdeli, dokunmatik ekranlı VIP kabin ve salon TV, ses, ışık ve perde kontrol kumandası.",
    descriptionHtml: "<p><strong>Control4 Halo Touch</strong>, tek bir zarif kumanda ile yat salonundaki TV, uydu, Apple TV, Marantz/Denon ses sistemi, perde ve aydınlatma senaryolarını kontrol etmenizi sağlar.</p>",
    specs: [
      { label: "Marka", value: "Control4" },
      { label: "Gövde", value: "CNC Fırçalanmış Alüminyum · 3.2\" Dokunmatik" },
    ],
    coverImage: IMG.control4,
  },
  {
    title: "Control4 Triad AMS16 16 Bölge Yat Ses Matrisi",
    slug: "control4-triad-ams16-16-bolge-yat-ses-matrisi",
    sku: "C4-AMS16",
    brand: "Control4",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Control4", "Marine Ses Sistemleri"],
    shortDescription: "Büyük motoryat ve superyatlarda 16 farklı kabin ve güverteye kayıpsız, bağımsız ses dağıtımı sağlayan profesyonel matris.",
    descriptionHtml: "<p><strong>Triad AMS16</strong>, 16 giriş ve 16 çıkış kapasitesiyle her kabinde farklı müzik kaynağı dinlenmesini sağlayan Control4 ekosisteminin profesyonel ses matrisidir.</p>",
    specs: [
      { label: "Marka", value: "Control4 / Triad" },
      { label: "Kapasite", value: "16 Giriş × 16 Bağımsız Bölge" },
    ],
    coverImage: IMG.automation,
  },

  // CRESTRON (3)
  {
    title: "Crestron CP4N 4-Series Superyat Kontrol İşlemcisi",
    slug: "crestron-cp4n-4-series-superyat-kontrol-islemcisi",
    sku: "CRS-CP4N",
    brand: "Crestron",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Crestron", "Superyat Otomasyonu"],
    shortDescription: "İzole Control Subnet ağıyla 10 eşzamanlı program çalıştırabilen, megayat ve superyat standartlarında 4-Series ana otomasyon beyni.",
    descriptionHtml: "<p><strong>Crestron CP4N</strong>, 30m–100m+ superyat projelerinde aydınlatma, HVAC iklimlendirme, motorlu perde/panjur, AV matris ve güvenlik sistemlerini kurumsal kararlılıkla yöneten 4-Series kontrol işlemcisidir.</p>",
    specs: [
      { label: "Marka", value: "Crestron Marine" },
      { label: "İşlemci", value: "4-Series Multicore · İzole Control Subnet" },
      { label: "Kapasite", value: "10 Eşzamanlı Modüler Program" },
    ],
    coverImage: IMG.automation,
    featured: 1,
  },
  {
    title: 'Crestron TSW-1070 10.1" Dokunmatik Superyat Kabin Paneli',
    slug: "crestron-tsw-1070-dokunmatik-kabin-paneli",
    sku: "CRS-TSW-1070",
    brand: "Crestron",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Crestron", "Dokunmatik Panel"],
    shortDescription: "Superyat master süit ve VIP kabinler için özelleştirilebilir arayüzlü 10.1 inç PoE+ dokunmatik kontrol ekranı.",
    descriptionHtml: "<p><strong>Crestron TSW-1070</strong>, HTML5 tabanlı özel yat arayüzleriyle tekne sahibine perde, panjur, ışık, klima, kamera ve ses kontrolünü lüks bir deneyimle sunar.</p>",
    specs: [
      { label: "Marka", value: "Crestron" },
      { label: "Ekran", value: '10.1" Full HD Kapasitif · PoE+' },
    ],
    coverImage: IMG.control4,
  },
  {
    title: "Crestron DM NVX 360 4K60 AV-over-IP Yat Görüntü Dağıtıcı",
    slug: "crestron-dm-nvx-360-4k60-av-over-ip",
    sku: "CRS-DM-NVX-360",
    brand: "Crestron",
    primaryCategory: "Yat Otomasyonu",
    categories: ["Yat Otomasyonu", "Crestron", "Multimedya & TV"],
    shortDescription: "Tekne fiber/Ethernet ağı üzerinden sıfır gecikmeli 4K60 4:4:4 HDR görüntü ve ses dağıtımı.",
    descriptionHtml: "<p><strong>Crestron DM NVX 360</strong>, tüm kabin TV'lerine uydu, Apple TV, Plex ve köprüüstü harita görüntülerini sıfır gecikmeyle dağıtır.</p>",
    specs: [
      { label: "Marka", value: "Crestron" },
      { label: "Çözünürlük", value: "4K60 4:4:4 HDR · 1GbE Ağ Üzerinden" },
    ],
    coverImage: IMG.multimedia,
  },

  // MARANTZ (2)
  {
    title: "Marantz CINEMA 40 9.4 Kanal HEOS Yat Sinema Amfisi",
    slug: "marantz-cinema-40-9-4-kanal-heos-yat-amfisi",
    sku: "MRZ-CINEMA40",
    brand: "Marantz",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Marantz", "Yat Sinema & Hi-Fi"],
    shortDescription: "Lüks yat salonları için Dolby Atmos, 8K HDMI, HEOS çok odalı akış ve Control4/Crestron IP kontrollü referans AV amfi.",
    descriptionHtml: "<p><strong>Marantz CINEMA 40</strong>, sıcak ve müzikal Marantz ses karakterini süperyat ana salonlarına taşır; Control4 ve Crestron otomasyon sistemleriyle tam uyumludur.</p>",
    specs: [
      { label: "Marka", value: "Marantz" },
      { label: "Kanal & Güç", value: "9.4 Kanal · 125W/Kanal · Dolby Atmos" },
      { label: "Entegrasyon", value: "HEOS, AirPlay 2, Control4 & Crestron" },
    ],
    coverImage: IMG.audio,
  },
  {
    title: "Marantz MODEL M4 4 Bölge Çok Odalı Yat Streaming Amfisi",
    slug: "marantz-model-m4-4-bolge-yat-streaming-amfisi",
    sku: "MRZ-MODEL-M4",
    brand: "Marantz",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Marantz", "Çok Bölgeli Amfi"],
    shortDescription: "Rack kabine uyumlu 4 bölge / 8 kanal (100W/ch) HEOS dahili yüksek çözünürlüklü yat dağıtım amfisi.",
    descriptionHtml: "<p><strong>Marantz MODEL M4</strong>, tek bir 2U rack kasada 4 farklı tekne bölgesine yüksek güçlü, bağımsız AirPlay 2 ve HEOS ses akışı sunar.</p>",
    specs: [
      { label: "Marka", value: "Marantz" },
      { label: "Kapasite", value: "4 Bölge / 8 × 100W · 2U Rack" },
    ],
    coverImage: IMG.audioDeck,
  },

  // DALI (2)
  {
    title: "DALI PHANTOM E-60 WR IP65 Neme Dayanıklı Tavan Hoparlörü",
    slug: "dali-phantom-e-60-wr-ip65-marine-tavan-hoparloru",
    sku: "DALI-PE60-WR",
    brand: "DALI",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "DALI", "Gömme Hoparlör"],
    shortDescription: "IP65 su ve nem korumalı, kokpit tavanı, spa ve yarı açık yat güverteleri için odyofil kalitesinde gömme hoparlör.",
    descriptionHtml: "<p><strong>DALI PHANTOM E-60 WR</strong>, Danimarka odyofil mühendisliğini IP65 korozyon ve nem korumasıyla birleştirerek yat tavan ve yarı açık güvertelerinde kusursuz akustik sunar.</p>",
    specs: [
      { label: "Marka", value: "DALI" },
      { label: "Koruma", value: "IP65 Weather Resistant (-20°C / +60°C)" },
      { label: "Sürücü", value: '6.5" Polipropilen + 25mm Soft Dome Tweeter' },
    ],
    coverImage: IMG.audio,
  },
  {
    title: "DALI PHANTOM M-375 Kabin & Salon Duvar İçi Hi-Fi Hoparlör",
    slug: "dali-phantom-m-375-kabin-salon-hifi-hoparlor",
    sku: "DALI-PM375",
    brand: "DALI",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "DALI", "Hi-Fi"],
    shortDescription: "Master süit ve ana salon sinema sistemleri için hibrit tweeter modüllü ince duvar içi referans hoparlör.",
    descriptionHtml: "<p><strong>DALI PHANTOM M-375</strong>, yat mobilyasına ve duvar panellerine görünmez şekilde entegre olarak gerçek sinema ve Hi-Fi sahnesi oluşturur.</p>",
    specs: [
      { label: "Marka", value: "DALI" },
      { label: "Tip", value: "İnce Duvar İçi (In-Wall) Hibrit Tweeter" },
    ],
    coverImage: IMG.tv,
  },

  // YAMAHA (3)
  {
    title: "Yamaha RX-A6A AVENTAGE 9.2 Kanal Yat AV Receiver",
    slug: "yamaha-rx-a6a-aventage-9-2-kanal-yat-av-receiver",
    sku: "YMH-RX-A6A",
    brand: "Yamaha",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Yamaha", "AV Receiver"],
    shortDescription: "Yat salon ve güverteleri için MusicCast çok odalı ses, YPAO akustik kalibrasyon ve 9.2 kanal yüksek güçlü Yamaha AVENTAGE amfi.",
    descriptionHtml: "<p><strong>Yamaha RX-A6A AVENTAGE</strong>, titreşim önleyici şasisi, MusicCast çok bölgeli kontrolü ve Control4/Crestron sürücüleriyle yat multimedya odalarında yüksek güvenilirlik sunar. Bodrum, Yalıkavak, Didim ve Göcek marinalarında kurulum ve kalibrasyon desteği Marinsis tarafından verilir.</p>",
    specs: [
      { label: "Marka", value: "Yamaha" },
      { label: "Kanal & Güç", value: "9.2 Kanal · 150W/Kanal · MusicCast" },
      { label: "Kalibrasyon", value: "YPAO™-R.S.C. 3D Çok Noktalı Ölçüm" },
    ],
    coverImage: IMG.audio,
    featured: 1,
  },
  {
    title: "Yamaha XDA-QS5400RK MusicCast 4 Bölge Rack Yat Amfisi",
    slug: "yamaha-xda-qs5400rk-musiccast-4-bolge-yat-amfisi",
    sku: "YMH-QS5400RK",
    brand: "Yamaha",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Yamaha", "Çok Bölgeli Amfi"],
    shortDescription: "Ultra ince 1U rack tasarımda 4 bağımsız MusicCast bölgesi ve 8 kanal yüksek verimli ses çıkışı.",
    descriptionHtml: "<p><strong>Yamaha XDA-QS5400RK</strong>, teknedeki dar teknik dolaplara sığan 1U yapısıyla 4 farklı güverte ve kabine bağımsız Spotify, AirPlay 2 ve yerel ses akışı sağlar.</p>",
    specs: [
      { label: "Marka", value: "Yamaha" },
      { label: "Kapasite", value: "4 Bölge / 8 Kanal · 1U Rack" },
    ],
    coverImage: IMG.audioDeck,
  },
  {
    title: "Yamaha NS-AW592 Su Sıçramasına Dayanıklı Güverte Hoparlörü",
    slug: "yamaha-ns-aw592-guverte-hoparloru",
    sku: "YMH-NS-AW592",
    brand: "Yamaha",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Yamaha", "Güverte Hoparlörü"],
    shortDescription: "Kıç havuzluk ve üst güverte için UV ve su sıçramasına dayanıklı, yönlendirilebilir braketli Yamaha dış mekan hoparlör çifti.",
    descriptionHtml: "<p><strong>Yamaha NS-AW592</strong>, geniş açılı ses dağılımı ve paslanmaz montaj braketiyle gulet ve motoryat açık alanlarında uzun ömürlü performans verir.</p>",
    specs: [
      { label: "Marka", value: "Yamaha" },
      { label: "Güç & Koruma", value: "150W Max · Su & UV Dayanımlı" },
    ],
    coverImage: IMG.audio,
  },

  // DENON (2)
  {
    title: "Denon AVR-X4800H 9.4 Kanal HEOS Yat AV Receiver",
    slug: "denon-avr-x4800h-9-4-kanal-heos-yat-av-receiver",
    sku: "DNN-AVRX4800H",
    brand: "Denon",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Denon", "AV Receiver"],
    shortDescription: "Japonya üretimi monolitik amfi tasarımı, HEOS çok odalı yayın ve Control4 entegrasyonlu referans yat AV receiver.",
    descriptionHtml: "<p><strong>Denon AVR-X4800H</strong>, Didim D-Marin M/Y Aresya gibi Marinsis projelerinde tercih edilen güçlü çok bölgeli AV kontrol merkezidir.</p>",
    specs: [
      { label: "Marka", value: "Denon" },
      { label: "Kanal & Güç", value: "9.4 Kanal · 125W/Kanal · HEOS Dahili" },
    ],
    coverImage: IMG.audioDeck,
  },
  {
    title: "Denon HEOS Drive HS2 4 Bölge 8 Kanal Yat Ses Amfisi",
    slug: "denon-heos-drive-hs2-4-bolge-yat-ses-amfisi",
    sku: "DNN-HEOS-DRIVE",
    brand: "Denon",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Denon", "Çok Bölgeli Amfi"],
    shortDescription: "Tek cihazla 4 tekne bölgesini yöneten, Dolby Digital destekli kompakt rack çok bölgeli yat amfisi.",
    descriptionHtml: "<p><strong>Denon HEOS Drive HS2</strong>, kabinler ve güverteler arasında tek uygulama veya Control4 üzerinden kusursuz müzik senkronizasyonu sağlar.</p>",
    specs: [
      { label: "Marka", value: "Denon" },
      { label: "Kapasite", value: "4 Bölge / 8 × 60W · Rack Uyumlu" },
    ],
    coverImage: IMG.audio,
  },

  // JL AUDIO (3)
  {
    title: 'JL Audio M6-880X-C 8.8" Marine Koaksiyel Güverte Hoparlörü',
    slug: "jl-audio-m6-880x-c-8-8-marine-hoparlor",
    sku: "JLA-M6-880X",
    brand: "JL Audio",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "JL Audio", "Güverte Hoparlörü"],
    shortDescription: "Dünyanın referans marine hoparlörü: Transflective™ RGB LED aydınlatmalı, 8.8 inç yüksek çıkışlı tuzlu su dayanımlı hoparlör.",
    descriptionHtml: "<p><strong>JL Audio M6-880X</strong>, süperyat ve lüks motoryat güvertelerinde rakipsiz ses berraklığı ve bas tepkisi sunan amiral marine hoparlörüdür.</p>",
    specs: [
      { label: "Marka", value: "JL Audio" },
      { label: "Çap & Güç", value: '8.8" · 125W RMS · Tuz & UV Testli' },
    ],
    coverImage: IMG.audio,
    featured: 1,
  },
  {
    title: 'JL Audio M6-10IB 10" Infinite-Baffle Marine Subwoofer',
    slug: "jl-audio-m6-10ib-10-marine-subwoofer",
    sku: "JLA-M6-10IB",
    brand: "JL Audio",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "JL Audio", "Subwoofer"],
    shortDescription: "Açık deniz akustiği için geliştirilmiş 250W RMS gücünde derin ve kontrollü 10 inç marine subwoofer.",
    descriptionHtml: "<p><strong>JL Audio M6-10IB</strong>, tekne güvertesinde titreşimsiz, sıkı ve derin bas üretmek üzere sıfırdan deniz ortamı için tasarlanmıştır.</p>",
    specs: [
      { label: "Marka", value: "JL Audio" },
      { label: "Güç", value: "250W RMS · Infinite-Baffle" },
    ],
    coverImage: IMG.audioDeck,
  },
  {
    title: "JL Audio MVi800/8i DSP Dahili 8 Kanal Marine Amfi",
    slug: "jl-audio-mvi800-8i-dsp-8-kanal-marine-amfi",
    sku: "JLA-MV800-8I",
    brand: "JL Audio",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "JL Audio", "Marine Amfi"],
    shortDescription: "Entegre dijital ses işlemcili (DSP) ve NexD2™ yüksek verimli 8 kanallı profesyonel marine amplifikatör.",
    descriptionHtml: "<p><strong>JL Audio MVi800/8i</strong>, tekne akustiğine özel TüN® DSP kalibrasyonuyla her koltukta stüdyo netliğinde ses dengesi kurar.</p>",
    specs: [
      { label: "Marka", value: "JL Audio" },
      { label: "Kanal & DSP", value: "8 × 100W · Dahili 10 Kanal DSP" },
    ],
    coverImage: IMG.audio,
  },

  // FLIR (2)
  {
    title: "FLIR M364C Gyro-Stabilize Termal & Renkli Gece Görüş Kamerası",
    slug: "flir-m364c-gyro-stabilize-termal-gece-gorus-kamerasi",
    sku: "FLIR-M364C",
    brand: "FLIR",
    primaryCategory: "Termal & Güvenlik Kamerası",
    categories: ["Termal & Güvenlik Kamerası", "FLIR", "Gece Görüş"],
    shortDescription: "Color Thermal Vision™ (CTV), 2 eksen gyro stabilizasyon ve ultra düşük ışık sensörüyle zifiri karanlıkta güvenli gece seyri.",
    descriptionHtml: "<p><strong>FLIR M364C</strong>, 640×512 yüksek çözünürlüklü termal çekirdeği ve renkli düşük ışık kamerasını birleştirerek gece seyrinde şamandıra, tekne ve denize düşen kişileri kilometrelerce öteden tespit eder. Simrad, Raymarine Axiom ve B&amp;G ekranlarına tam entegredir.</p>",
    specs: [
      { label: "Marka", value: "FLIR Marine" },
      { label: "Çözünürlük", value: "640×512 Termal + Full HD Düşük Işık" },
      { label: "Stabilizasyon", value: "Aktif 2 Eksen Gyro-Stabilizasyon · CTV" },
    ],
    coverImage: IMG.flir,
    featured: 1,
  },
  {
    title: "FLIR M232 Pan-Tilt Boson Termal Marine Kamera (ClearCruise)",
    slug: "flir-m232-pan-tilt-boson-termal-marine-kamera",
    sku: "FLIR-M232",
    brand: "FLIR",
    primaryCategory: "Termal & Güvenlik Kamerası",
    categories: ["Termal & Güvenlik Kamerası", "FLIR", "Gece Görüş"],
    shortDescription: "Kompakt pan-tilt tasarım, Boson™ termal çekirdek ve ClearCruise™ akıllı çarpışma uyarı analitiği.",
    descriptionHtml: "<p><strong>FLIR M232</strong>, motoryat ve yelkenliler için kompakt, ekonomik ve yüksek performanslı termal gece görüş kamerasıdır.</p>",
    specs: [
      { label: "Marka", value: "FLIR Marine" },
      { label: "Çekirdek", value: "320×240 Boson™ Termal · ClearCruise™" },
    ],
    coverImage: IMG.flir,
  },

  // AXIS COMMUNICATIONS (3)
  {
    title: "Axis Q6075-E 316L Paslanmaz Marine PTZ Güvenlik Kamerası",
    slug: "axis-q6075-e-marine-ptz-guvenlik-kamerasi",
    sku: "AXS-Q6075E",
    brand: "Axis",
    primaryCategory: "Termal & Güvenlik Kamerası",
    categories: ["Termal & Güvenlik Kamerası", "Axis", "Güvenlik Kamerası"],
    shortDescription: "40x optik zoom, Lightfinder 2.0 gece görüşü ve ağır deniz ortamlarına dayanıklı PTZ superyat çevre güvenlik kamerası.",
    descriptionHtml: "<p><strong>Axis Q6075-E</strong>, süperyat güverte ve iskele çevresinde 360° kesintisiz izleme, otomatik nesne takibi ve Control4/Crestron ekran entegrasyonu sunar.</p>",
    specs: [
      { label: "Marka", value: "Axis Communications" },
      { label: "Zoom & Görüntü", value: "HDTV 1080p · 40x Optik Zoom · Lightfinder 2.0" },
      { label: "Koruma", value: "IP66 / NEMA 4X · Deniz Ortamı Dayanımı" },
    ],
    coverImage: IMG.cruise,
  },
  {
    title: "Axis P3265-LVE Marine Dış Ortam Dome IP Kamera",
    slug: "axis-p3265-lve-marine-dome-ip-kamera",
    sku: "AXS-P3265-LVE",
    brand: "Axis",
    primaryCategory: "Termal & Güvenlik Kamerası",
    categories: ["Termal & Güvenlik Kamerası", "Axis", "Güvenlik Kamerası"],
    shortDescription: "Derin öğrenme analitiği, OptimizedIR gece görüşü ve IK10 darbe/suya dayanıklı güverte & pasarella dome kamerası.",
    descriptionHtml: "<p><strong>Axis P3265-LVE</strong>, yat kıç havuzluk, yan güverte ve pasarella girişlerinde akıllı insan/hareket algılama ve mobil canlı izleme sağlar.</p>",
    specs: [
      { label: "Marka", value: "Axis Communications" },
      { label: "Koruma", value: "IP66 / IK10 · OptimizedIR 40m" },
    ],
    coverImage: IMG.yachtNight,
  },
  {
    title: "Axis M3086-V Makine Dairesi & Kabin Mini Dome Kamera",
    slug: "axis-m3086-v-makine-dairesi-mini-dome-kamera",
    sku: "AXS-M3086V",
    brand: "Axis",
    primaryCategory: "Termal & Güvenlik Kamerası",
    categories: ["Termal & Güvenlik Kamerası", "Axis", "Makine Dairesi"],
    shortDescription: "4 MP geniş açılı, kompakt gövdeli makine dairesi ve salon izleme IP kamerası.",
    descriptionHtml: "<p><strong>Axis M3086-V</strong>, köprüüstü ekranlarından ve telefondan makine dairesini anlık denetlemenizi sağlayan yüksek kaliteli mini dome kameradır.</p>",
    specs: [
      { label: "Marka", value: "Axis Communications" },
      { label: "Çözünürlük", value: "4 MP · Geniş Açı · PoE" },
    ],
    coverImage: IMG.electronics,
  },

  // AJAX SYSTEMS (2)
  {
    title: "Ajax Hub 2 Plus (4G LTE + Ethernet) Akıllı Tekne Alarm Merkezi",
    slug: "ajax-hub-2-plus-akilli-tekne-alarm-merkezi",
    sku: "AJX-HUB2PLUS",
    brand: "Ajax",
    primaryCategory: "Alarm & Yangın Sistemleri",
    categories: ["Alarm & Yangın Sistemleri", "Ajax", "Tekne Alarmı"],
    shortDescription: "Çift SIM 4G LTE + Wi-Fi + Ethernet yedekli, teknede izinsiz giriş, sahil besleme kesintisi ve sintine takibi yapan akıllı alarm merkezi.",
    descriptionHtml: "<p><strong>Ajax Hub 2 Plus</strong>, tekneniz marinada veya çekek yerinde bağlıyken kapak/kapı açılma, hareket, sahil elektrik kesintisi ve sintine su baskını durumlarında cep telefonunuza saniyeler içinde fotoğraf destekli bildirim gönderir.</p>",
    specs: [
      { label: "Marka", value: "Ajax Systems" },
      { label: "Bağlantı", value: "2× SIM 4G LTE + Wi-Fi + Ethernet" },
      { label: "Kapasite", value: "200 Kablosuz Dedektör · 12V DC Tekne Uyumlu" },
    ],
    coverImage: IMG.electronics,
    featured: 1,
  },
  {
    title: "Ajax FireProtect 2 + LeaksProtect Sintine & Yangın Sensör Kiti",
    slug: "ajax-fireprotect-2-leaksprotect-sintine-yangin-kiti",
    sku: "AJX-MARINE-KIT",
    brand: "Ajax",
    primaryCategory: "Alarm & Yangın Sistemleri",
    categories: ["Alarm & Yangın Sistemleri", "Ajax", "Yangın & Sintine"],
    shortDescription: "Tekne kabinleri ve makine dairesi için optik duman, ısı, karbonmonoksit ve sintine su baskını kablosuz güvenlik paketi.",
    descriptionHtml: "<p><strong>Ajax Marine Güvenlik Kiti</strong>, sintinede su yükselmesi veya kabin/makine dairesinde duman/ısı artışı anında sireni ve mobil uygulamayı tetikler.</p>",
    specs: [
      { label: "Marka", value: "Ajax Systems" },
      { label: "Algılama", value: "Duman + Isı + CO + Sintine Su Baskını" },
    ],
    coverImage: IMG.cruise,
  },

  // RAYMARINE AXIOM (3)
  {
    title: 'Raymarine Axiom 2 Pro 16" RVM HybridTouch Chartplotter',
    slug: "raymarine-axiom-2-pro-16-rvm-hybridtouch-chartplotter",
    sku: "RAY-AX2PRO16",
    brand: "Raymarine",
    primaryCategory: "Chartplotter",
    categories: ["Chartplotter", "Raymarine", "Seyir Sistemleri"],
    shortDescription: "6 çekirdekli işlemci, RealVision MAX 3D sonar, dokunmatik + fiziksel tuş HybridTouch kontrol ve HydroTough™ nano kaplamalı 16 inç ekran.",
    descriptionHtml: "<p><strong>Raymarine Axiom 2 Pro 16 RVM</strong>, sert deniz şartlarında hem dokunmatik hem fiziksel tuşla kontrol edilen, FLIR termal kamera ve Cyclone radarla tam entegre yeni nesil chartplotterdır.</p>",
    specs: [
      { label: "Marka", value: "Raymarine (Axiom)" },
      { label: "Ekran & Sonar", value: '15.6" IPS · RealVision MAX 3D + 1kW CHIRP' },
      { label: "İşletim Sistemi", value: "LightHouse 4 · NMEA 2000 & SeaTalkng" },
    ],
    coverImage: IMG.simrad,
    featured: 1,
  },
  {
    title: 'Raymarine Axiom 2 XL 22" Glass Bridge Superyat Ekranı',
    slug: "raymarine-axiom-2-xl-22-glass-bridge-ekrani",
    sku: "RAY-AX2XL22",
    brand: "Raymarine",
    primaryCategory: "Chartplotter",
    categories: ["Chartplotter", "Raymarine", "Seyir Sistemleri"],
    shortDescription: "Superyat köprüüstü konsolları için ultra parlak 22 inç cam köprü (Glass Bridge) çok fonksiyonlu seyir ve kamera ekranı.",
    descriptionHtml: "<p><strong>Raymarine Axiom 2 XL 22&quot;</strong>, çoklu kamera, FLIR gece görüşü, radar ve dijital anahtarlama ekranlarını tek dev cam konsolda toplar.</p>",
    specs: [
      { label: "Marka", value: "Raymarine (Axiom)" },
      { label: "Ekran", value: '22" Full HD Glass Bridge · HDMI Giriş/Çıkış' },
    ],
    coverImage: IMG.bg,
  },
  {
    title: "Raymarine Cyclone Pro Open-Array Marine Radar",
    slug: "raymarine-cyclone-pro-open-array-marine-radar",
    sku: "RAY-CYCLONE",
    brand: "Raymarine",
    primaryCategory: "Radar",
    categories: ["Radar", "Raymarine", "Seyir Sistemleri"],
    shortDescription: "110W eşdeğeri CHIRP Pulse Compression, 100 knot rüzgar dayanımı ve kuş/hedef ayrıştırma teknolojili açık anten marine radar.",
    descriptionHtml: "<p><strong>Raymarine Cyclone Pro</strong>, uçak kanadından ilham alan aerodinamik gövdesiyle kalabalık sularda ve açık denizde üstün hedef ayrımı sunar.</p>",
    specs: [
      { label: "Marka", value: "Raymarine" },
      { label: "Teknoloji", value: "Solid-State CHIRP · 60 RPM · RangeFusion" },
    ],
    coverImage: IMG.radar,
  },

  // STARLINK, PEPLINK, VICTRON, INTELLIAN, FUSION (5)
  {
    title: "Starlink Maritime Flat High Performance Deniz İnterneti Kiti",
    slug: "starlink-maritime-flat-high-performance-deniz-interneti",
    sku: "SLK-MARITIME",
    brand: "Starlink",
    primaryCategory: "Deniz İnterneti & Uydu",
    categories: ["Deniz İnterneti & Uydu", "Starlink", "Data Sistemleri"],
    shortDescription: "Açık denizde ve Ege koylarında 220+ Mbps düşük gecikmeli uydu interneti; DC güç dönüşümü ve marin montaj dahil anahtar teslim kurulum.",
    descriptionHtml: "<p><strong>Starlink Maritime Flat High Performance</strong>, seyir halindeyken veya demirdeyken teknenizde ofis kalitesinde görüntülü görüşme, 4K yayın ve uzaktan kamera erişimi sağlar. Marinsis tarafından su geçirmez kablolama ve Peplink entegrasyonuyla kurulur.</p>",
    specs: [
      { label: "Marka", value: "Starlink Maritime" },
      { label: "Koruma", value: "IP56 Tuzlu Su & Rüzgar Dayanımlı Düz Anten" },
      { label: "Kurulum", value: "Marinsis Bodrum, Didim, Göcek, Marmaris" },
    ],
    coverImage: IMG.yachtNight,
    featured: 1,
  },
  {
    title: "Peplink MAX BR2 Pro 5G + Starlink Dual-WAN Marine Router",
    slug: "peplink-max-br2-pro-5g-starlink-marine-router",
    sku: "PEP-BR2PRO-5G",
    brand: "Peplink",
    primaryCategory: "Deniz İnterneti & Uydu",
    categories: ["Deniz İnterneti & Uydu", "Peplink", "Data Sistemleri"],
    shortDescription: "Çift 5G modem + Starlink + Marina Wi-Fi hatlarını SpeedFusion ile birleştiren kopmayan süperyat internet router'ı.",
    descriptionHtml: "<p><strong>Peplink MAX BR2 Pro</strong>, 5G hücresel veri ile Starlink uydu internetini kesintisiz birleştirerek misafir, mürettebat ve güvenlik kameraları için ayrı VLAN ağları oluşturur.</p>",
    specs: [
      { label: "Marka", value: "Peplink" },
      { label: "Bağlantı", value: "Dual 5G LTE + Dual WAN (Starlink) + Wi-Fi 6" },
    ],
    coverImage: IMG.electronics,
  },
  {
    title: "Victron Energy Cerbo GX + GX Touch 70 Akıllı Enerji & Tank İzleme",
    slug: "victron-energy-cerbo-gx-touch-70-enerji-izleme",
    sku: "VIC-CERBO-GX70",
    brand: "Victron Energy",
    primaryCategory: "Enerji & İzleme",
    categories: ["Enerji & İzleme", "Victron Energy", "Elektronik Sistemleri"],
    shortDescription: "Akü bankaları, inverter, güneş paneli, jeneratör ve yakıt/su tanklarını hem dokunmatik ekrandan hem uzaktan VRM portalından canlı izleme.",
    descriptionHtml: "<p><strong>Victron Cerbo GX + GX Touch 70</strong>, teknenizin tüm enerji ve tank verilerini NMEA 2000 üzerinden Simrad, B&amp;G ve Raymarine ekranlarına aktarır.</p>",
    specs: [
      { label: "Marka", value: "Victron Energy" },
      { label: "Ekran & Ağ", value: '7" Su Korumalı Dokunmatik · NMEA 2000 / VRM' },
    ],
    coverImage: IMG.electronics,
  },
  {
    title: "Intellian v100NX Marine Uydu Haberleşme & TVRO Anteni",
    slug: "intellian-v100nx-marine-uydu-haberlesme-tvro",
    sku: "INT-V100NX",
    brand: "Intellian",
    primaryCategory: "Deniz İnterneti & Uydu",
    categories: ["Deniz İnterneti & Uydu", "Intellian", "Haberleşme Sistemleri"],
    shortDescription: "1 metrelik Ku/Ka-Band dönüştürülebilir, yüksek hızlı deniz uydu haberleşme ve global uydu TV anten sistemi.",
    descriptionHtml: "<p><strong>Intellian v100NX</strong>, uzun menzilli açık deniz seyirlerinde kesintisiz uydu televizyon ve kurumsal VSAT internet bağlantısı sunar.</p>",
    specs: [
      { label: "Marka", value: "Intellian" },
      { label: "Bant", value: "Ku-Band / Ka-Band Dönüştürülebilir · 1.05m" },
    ],
    coverImage: IMG.cruise,
  },
  {
    title: "Fusion Apollo RA770 Wi-Fi Dokunmatik Marine Müzik Sistemi",
    slug: "fusion-apollo-ra770-wifi-dokunmatik-marine-muzik-sistemi",
    sku: "FUS-RA770",
    brand: "Fusion",
    primaryCategory: "Marine Ses Sistemleri",
    categories: ["Marine Ses Sistemleri", "Fusion", "Medya Ünitesi"],
    shortDescription: "Dahili Wi-Fi, Apple AirPlay 2, DSP ses profili ve tek parça cam dokunmatik ekranlı ödüllü marine ana ünite.",
    descriptionHtml: "<p><strong>Fusion Apollo RA770</strong>, IPX6/IPX7 ön panel koruması, PartyBus™ çok bölgeli ağ akışı ve NMEA 2000 entegrasyonuyla teknelerin en çok tercih edilen marine müzik ünitesidir.</p>",
    specs: [
      { label: "Marka", value: "Fusion (Garmin)" },
      { label: "Özellik", value: "Wi-Fi · AirPlay 2 · 4 Bölge · DSP · NMEA 2000" },
    ],
    coverImage: IMG.audioDeck,
  },
];

export async function seedExpandedCatalog() {
  const now = new Date().toISOString();
  let inserted = 0;

  for (let i = 0; i < EXPANDED_MARINE_PRODUCTS.length; i++) {
    const p = EXPANDED_MARINE_PRODUCTS[i];
    await db
      .insert(schema.products)
      .values({
        wpId: null,
        title: p.title,
        slug: p.slug,
        sku: p.sku,
        brand: p.brand,
        primaryCategory: p.primaryCategory,
        categoriesJson: JSON.stringify(p.categories),
        shortDescription: p.shortDescription,
        descriptionHtml: p.descriptionHtml,
        specsJson: JSON.stringify(p.specs),
        coverImage: p.coverImage,
        galleryJson: JSON.stringify([p.coverImage]),
        price: null,
        currency: "EUR",
        status: "active",
        featured: p.featured ?? 0,
        sortOrder: 100 + i,
        createdAt: now,
        updatedAt: now,
      })
      .onConflictDoNothing();
    inserted++;
  }

  console.log(`Expanded catalog synced: ${inserted} flagship marine electronics products processed.`);
}

if (require.main === module) {
  seedExpandedCatalog()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Expanded catalog seed failed:", err);
      process.exit(1);
    });
}
