export interface MarinaInfo {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  regionGroup: "Bodrum Yarımadası" | "Didim & Güllük" | "Göcek, Marmaris & Fethiye" | "İzmir, Çeşme & Kuşadası" | "Türkiye Geneli";
  serviceTier: "Aynı Gün Mobil Servis" | "Hızlı Ege Bölge Servisi" | "Türkiye Geneli Proje & Refit";
  responseTime: string;
  maxLength: string;
  summary: string;
  localHighlights: string[];
  commonYachtBrands: string[];
  typicalAudioSystems: string[];
  nearbyReference?: { title: string; slug: string };
}

export interface MarinaServiceDef {
  slug: string;
  title: string;
  shortTitle: string;
  seoKeyword: string;
  summary: string;
  brands: string[];
  categories: string[];
  deliverables: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const TURKEY_MARINAS: MarinaInfo[] = [
  // Bodrum Yarımadası (Ana Merkez)
  {
    slug: "yalikavak-marina",
    name: "Yalıkavak Marina",
    shortName: "Yalıkavak Marina",
    city: "Bodrum / Muğla",
    regionGroup: "Bodrum Yarımadası",
    serviceTier: "Aynı Gün Mobil Servis",
    responseTime: "2–4 Saat İçinde Yerinde Müdahale",
    maxLength: "140m Megayat Kapasitesi",
    summary:
      "Dünyanın en iyi süperyat marinalarından Yalıkavak Marina'da bağlı megayat, motoryat ve yelkenliler için Marinsis Bodrum merkez ekibimizle aynı gün yerinde keşif, ses sistemi montajı, otomasyon, kamera, alarm ve seyir elektroniği servisi sunuyoruz.",
    localHighlights: [
      "140m'ye kadar megayat ve süperyatlara yerinde mühendislik ekibi",
      "Rockford Fosgate, JL Audio, Yamaha, Marantz, Control4 & Crestron uzmanlığı",
      "FLIR termal kamera, Axis IP güvenlik ve Starlink Maritime kurulumu",
    ],
    commonYachtBrands: [
      "ferretti-yachts",
      "azimut-yachts",
      "sanlorenzo",
      "riva-yachts",
      "pershing-yachts",
      "sunseeker",
      "princess-yachts",
      "custom-line",
      "feadship-superyat",
    ],
    typicalAudioSystems: [
      "JL Audio M6 / MVi DSP",
      "Rockford Fosgate M2",
      "Sonance & DALI Mimari",
      "Marantz / Denon AV",
      "Crestron & Control4 Multi-Zone",
    ],
    nearbyReference: {
      title: "M/Y JOY (70m Feadship Megayat)",
      slug: "my-joy-70m-feadship-superyat",
    },
  },
  {
    slug: "milta-bodrum-marina",
    name: "Milta Bodrum Marina",
    shortName: "Milta Bodrum",
    city: "Bodrum Merkez / Muğla",
    regionGroup: "Bodrum Yarımadası",
    serviceTier: "Aynı Gün Mobil Servis",
    responseTime: "1–2 Saat İçinde Yerinde Müdahale",
    maxLength: "75m Superyat Kapasitesi",
    summary:
      "Bodrum merkezdeki ofisimize dakikalar mesafedeki Milta Bodrum Marina'da tekne sahipleri ve kaptanlara 7/24 deniz elektroniği arıza tespiti, Simrad/B&G/Axiom kalibrasyonu, ses ve güvenlik sistemleri montajı sağlıyoruz.",
    localHighlights: [
      "Marinsis Eskiçeşme merkez ofisine 5 dakika mesafe",
      "Acil seyir, otopilot, radar ve VHF/AIS arıza müdahalesi",
      "Gulet, yelkenli ve motoryatlar için hızlı sezon hazırlığı",
    ],
    commonYachtBrands: [
      "beneteau",
      "dufour-yachts",
      "ferretti-yachts",
      "azimut-yachts",
      "lagoon-catamarans",
      "jeanneau",
      "bavaria-yachts",
      "bodrum-gulet-custom",
    ],
    typicalAudioSystems: [
      "Fusion Apollo / RA770",
      "JL Audio M6 / M3",
      "Rockford Fosgate Element Ready",
      "Yamaha MusicCast",
      "Control4 Kabin AV",
    ],
    nearbyReference: {
      title: "Dağlarca Gulet Teknesi — Bodrum",
      slug: "daglarca-gulet-teknesi-bodrum",
    },
  },
  {
    slug: "d-marin-turgutreis",
    name: "D-Marin Turgutreis",
    shortName: "D-Marin Turgutreis",
    city: "Bodrum / Muğla",
    regionGroup: "Bodrum Yarımadası",
    serviceTier: "Aynı Gün Mobil Servis",
    responseTime: "2–4 Saat İçinde Yerinde Müdahale",
    maxLength: "75m Superyat & Çekek Alanı",
    summary:
      "D-Marin Turgutreis'te bağlı veya kara park/çekek sahasında kışlayan tekneler için anahtar teslim elektronik yenileme, sonar/transducer montajı, yat otomasyonu ve marine ses sistemleri çözümleri sunuyoruz.",
    localHighlights: [
      "Çekek sahasında karina altı Airmar/Simrad/Lowrance transducer montajı",
      "Kışlama döneminde kapsamlı Control4 & Crestron refit projeleri",
      "Ajax tekne alarmı, sintine sensörü ve Axis IP kamera kurulumu",
    ],
    commonYachtBrands: [
      "beneteau",
      "ferretti-yachts",
      "dufour-yachts",
      "sunseeker",
      "princess-yachts",
      "lagoon-catamarans",
      "jeanneau",
      "bavaria-yachts",
    ],
    typicalAudioSystems: [
      "JL Audio M6",
      "Rockford Fosgate M2",
      "Fusion Apollo",
      "Denon / Marantz",
      "Control4 Otomasyon",
    ],
  },
  {
    slug: "aganlar-yachts-bodrum",
    name: "Ağanlar Yachts & Bodrum Tersaneleri",
    shortName: "Ağanlar / İçmeler",
    city: "İçmeler, Bodrum / Muğla",
    regionGroup: "Bodrum Yarımadası",
    serviceTier: "Aynı Gün Mobil Servis",
    responseTime: "Aynı Gün Tersane Mühendislik Desteği",
    maxLength: "50m+ Yeni İnşa & Refit Tersanesi",
    summary:
      "Bodrum İçmeler tersaneler bölgesi ve Ağanlar Yachts tersanesinde 44m kraliyet yatı Almasarrah gibi prestijli refit ve yeni inşa projelerinde ses, alarm, kamera, yangın ve tam otomasyon mühendisliği sunuyoruz.",
    localHighlights: [
      "44m Almasarrah kraliyet yatı refit referansımız Ağanlar Yachts'ta tamamlandı",
      "Yeni inşa ve refit teknelerde sıfırdan kablolama & NMEA 2000 mimarisi",
      "Yangın algılama, kamera, alarm, perde/panjur ve ses entegrasyonu",
    ],
    commonYachtBrands: [
      "bodrum-gulet-custom",
      "feadship-superyat",
      "custom-line",
      "ferretti-yachts",
      "azimut-yachts",
    ],
    typicalAudioSystems: [
      "Rockford Fosgate M2",
      "JL Audio M6 / MVi",
      "Marantz & DALI Hi-Fi",
      "Yamaha AVENTAGE",
      "Control4 & Crestron",
    ],
    nearbyReference: {
      title: "Almasarrah (44m Kraliyet Yatı) — Ağanlar Yachts Bodrum",
      slug: "almasarrah-44m-aganlar-yachts-bodrum",
    },
  },

  // Didim & Güllük
  {
    slug: "d-marin-didim",
    name: "D-Marin Didim",
    shortName: "D-Marin Didim",
    city: "Didim / Aydın",
    regionGroup: "Didim & Güllük",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "Aynı Gün / 24 Saat İçinde Mobil Ekip",
    maxLength: "70m Superyat & Geniş Çekek Sahası",
    summary:
      "D-Marin Didim'de Azimut 100 Grande Large (M/Y Aresya) gibi lüks motoryatlara gerçekleştirdiğimiz Control4 otomasyon, JL Audio/Denon ses, TV ve kablosuz internet projeleriyle Didim çevresinin lider marine elektronik çözüm ortağıyız.",
    localHighlights: [
      "D-Marin Didim'de M/Y Aresya (Azimut 100 Grande) aktif referansımız",
      "Büyük çekek sahasında süperyat refit, radar ve transducer montajı",
      "Starlink Maritime, Peplink 5G ve Control4 akıllı yat çözümleri",
    ],
    commonYachtBrands: [
      "azimut-yachts",
      "ferretti-yachts",
      "prestige-yachts",
      "absolute-yachts",
      "beneteau",
      "feadship-superyat",
    ],
    typicalAudioSystems: [
      "JL Audio M6",
      "Denon AVR-X",
      "Control4 Multi-Zone",
      "Rockford Fosgate",
      "Yamaha MusicCast",
    ],
    nearbyReference: {
      title: "M/Y Aresya (Azimut 100 Grande Large) — Didim D-Marin",
      slug: "my-aresya-azimut-100-grande-large",
    },
  },
  {
    slug: "port-iasos-gulluk",
    name: "Port İasos & Güllük Egesu Marina",
    shortName: "Güllük & Port İasos",
    city: "Güllük, Milas / Muğla",
    regionGroup: "Didim & Güllük",
    serviceTier: "Aynı Gün Mobil Servis",
    responseTime: "2–4 Saat İçinde Yerinde Müdahale",
    maxLength: "Güllük Körfezi Bağlama & Yat Kulübü",
    summary:
      "Güllük Körfezi, Port İasos ve Güllük Egesu Marina'da bağlı motoryat, yelkenli ve balıkçı tekneleri için hızlı yerinde elektronik servis, Lowrance/Simrad balık bulucu, alarm, kamera ve marine ses montajı sağlıyoruz.",
    localHighlights: [
      "Bodrum–Güllük hattında hızlı mobil servis aracı",
      "Balık bulucu, 3D sonar, chartplotter ve otopilot kurulumu",
      "Uzaktan izlenebilir Ajax tekne alarmı ve Axis/Hikvision kameralar",
    ],
    commonYachtBrands: [
      "beneteau",
      "jeanneau",
      "dufour-yachts",
      "bavaria-yachts",
      "bodrum-gulet-custom",
    ],
    typicalAudioSystems: [
      "Fusion Apollo",
      "Rockford Fosgate M1/M2",
      "JL Audio M3/M6",
    ],
  },

  // Göcek, Marmaris & Fethiye
  {
    slug: "d-marin-gocek",
    name: "D-Marin Göcek & Marintürk Göcek",
    shortName: "Göcek Marinaları",
    city: "Göcek / Muğla",
    regionGroup: "Göcek, Marmaris & Fethiye",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "24 Saat İçinde Mobil Mühendislik Ekibi",
    maxLength: "70m+ Superyat & 5 Altın Çıpa",
    summary:
      "Göcek koyları, D-Marin Göcek ve Marintürk Göcek (Village Port & Exclusive) marinalarındaki lüks yatlar için yerinde keşif, ses sistemi montajı, Starlink deniz interneti, B&G yelken navigasyonu ve Control4 otomasyon hizmeti veriyoruz.",
    localHighlights: [
      "Göcek koylarında kesintisiz Starlink Maritime & Peplink 5G kurulumu",
      "Yelkenliler için B&G Zeus³S, H5000 ve otopilot kalibrasyonu",
      "Motoryatlar için Rockford Fosgate, JL Audio, Yamaha ve Marantz AV",
    ],
    commonYachtBrands: [
      "ferretti-yachts",
      "azimut-yachts",
      "sunseeker",
      "princess-yachts",
      "sanlorenzo",
      "lagoon-catamarans",
      "beneteau",
      "dufour-yachts",
    ],
    typicalAudioSystems: [
      "JL Audio M6 / MVi",
      "Rockford Fosgate M2",
      "Fusion Apollo",
      "Marantz / DALI",
      "Control4 & Crestron",
    ],
  },
  {
    slug: "turunc-marina-marmaris",
    name: "Turunç Marina & Turunç Koyu (Marmaris)",
    shortName: "Turunç Marina",
    city: "Turunç, Marmaris / Muğla",
    regionGroup: "Göcek, Marmaris & Fethiye",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "24 Saat İçinde Mobil Mühendislik Ekibi",
    maxLength: "55m+ Yat, Yelkenli & Charter Filosu",
    summary:
      "Marmaris Yarımadası'nın seçkin bağlama noktası Turunç Marina ve Turunç Koyu'nda demirleyen Dufour, Beneteau, Jeanneau, Bavaria, Lagoon katamaranlar ile Ferretti, Azimut ve Sunseeker motoryatlara Marinsis × BilCELL mobil ekibimizle yerinde ses sistemi, seyir elektroniği, Starlink, kamera ve alarm servisi sunuyoruz.",
    localHighlights: [
      "Turunç Marina & Turunç Koyu'nda yelkenli, katamaran ve motoryatlara yerinde teknik servis",
      "Dufour, Beneteau, Lagoon, Bavaria & Ferretti OEM Fusion/JL Audio/Rockford ses yükseltmeleri",
      "Kaptan, mürettebat ve yat konsiyerj firmalarına 7/24 acil elektronik & yedek parça sevkiyatı",
    ],
    commonYachtBrands: [
      "dufour-yachts",
      "beneteau",
      "lagoon-catamarans",
      "bavaria-yachts",
      "jeanneau",
      "hanse-yachts",
      "ferretti-yachts",
      "azimut-yachts",
      "sunseeker",
      "bodrum-gulet-custom",
    ],
    typicalAudioSystems: [
      "Fusion Apollo / RA70N",
      "JL Audio M6 / M3",
      "Rockford Fosgate Element Ready",
      "Yamaha MusicCast",
      "Control4 Yat Otomasyonu",
    ],
  },
  {
    slug: "netsel-marmaris-marina",
    name: "Netsel Marmaris Marina",
    shortName: "Netsel Marmaris",
    city: "Marmaris / Muğla",
    regionGroup: "Göcek, Marmaris & Fethiye",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "24 Saat İçinde Mobil Mühendislik Ekibi",
    maxLength: "90m Megayat Kapasitesi",
    summary:
      "Marmaris merkezdeki Netsel Marina'da bağlı yerli ve yabancı bayraklı yatlara profesyonel marine elektronik, radar/termal kamera, ses sistemi, otomasyon ve teknik servis desteği sunuyoruz.",
    localHighlights: [
      "FLIR M364C / M232 termal gece görüş ve Raymarine Axiom kurulumu",
      "Marmaris sezonu öncesi kapsamlı elektronik bakım ve arıza giderme",
      "Yabancı bayraklı charter yatlara çok dilli teknik dokümantasyon",
    ],
    commonYachtBrands: [
      "beneteau",
      "dufour-yachts",
      "bavaria-yachts",
      "lagoon-catamarans",
      "azimut-yachts",
      "ferretti-yachts",
      "hanse-yachts",
    ],
    typicalAudioSystems: [
      "Fusion Apollo",
      "JL Audio M6",
      "Rockford Fosgate",
      "Marantz / Denon",
    ],
  },
  {
    slug: "marmaris-yat-marina",
    name: "Marmaris Yat Marina & Albatros Marina",
    shortName: "Marmaris Yat Marina",
    city: "Marmaris / Muğla",
    regionGroup: "Göcek, Marmaris & Fethiye",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "24 Saat İçinde Mobil Mühendislik Ekibi",
    maxLength: "Geniş Kara Park & Refit Üssü",
    summary:
      "Marmaris Yat Marina ve Albatros Marina'da kışlayan ve karaya alınan yelkenli, katamaran ve motoryatlar için anahtar teslim refit elektroniği, transducer, otopilot ve güvenlik sistemleri kuruyoruz.",
    localHighlights: [
      "Kışlama dönemine özel anahtar teslim refit paketleri",
      "Victron Energy enerji/akü izleme ve NMEA 2000 ağ yenileme",
      "Ajax kablosuz alarm ve sintine güvenlik sistemleri",
    ],
    commonYachtBrands: [
      "beneteau",
      "dufour-yachts",
      "bavaria-yachts",
      "lagoon-catamarans",
      "jeanneau",
      "hanse-yachts",
    ],
    typicalAudioSystems: [
      "Fusion Apollo",
      "JL Audio M3/M6",
      "Rockford Fosgate",
    ],
  },
  {
    slug: "ece-saray-fethiye-marina",
    name: "Ece Saray Marina (Fethiye)",
    shortName: "Fethiye Ece Saray",
    city: "Fethiye / Muğla",
    regionGroup: "Göcek, Marmaris & Fethiye",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "24 Saat İçinde Mobil Mühendislik Ekibi",
    maxLength: "60m Superyat Kapasitesi",
    summary:
      "Fethiye Körfezi'nin prestijli üssü Ece Saray Marina'da bağlı yat, gulet ve yelkenlilere ses sistemleri, uydu TV, Starlink internet, kamera/alarm ve köprüüstü seyir elektroniği kurulumu sağlıyoruz.",
    localHighlights: [
      "Fethiye–Göcek hattında yerinde keşif ve montaj ekibi",
      "Gulet ve motoryatlar için gizli TV, JL Audio ve DALI ses çözümleri",
      "Simrad, B&G ve Raymarine Axiom yetkili kurulum desteği",
    ],
    commonYachtBrands: [
      "dufour-yachts",
      "beneteau",
      "lagoon-catamarans",
      "bavaria-yachts",
      "bodrum-gulet-custom",
    ],
    typicalAudioSystems: [
      "JL Audio M6",
      "Fusion Apollo",
      "DALI & Yamaha",
      "Rockford Fosgate",
    ],
  },

  // İzmir, Çeşme & Kuşadası
  {
    slug: "setur-kusadasi-marina",
    name: "Setur Kuşadası Marina",
    shortName: "Kuşadası Marina",
    city: "Kuşadası / Aydın",
    regionGroup: "İzmir, Çeşme & Kuşadası",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "24–48 Saat İçinde Bölge Ekibi",
    maxLength: "Büyük Yat & Teknik Servis",
    summary:
      "Setur Kuşadası Marina'da bağlı tekneler için Bodrum/Didim mobil ekibimizle ses, otomasyon, kamera, alarm, radar ve seyir elektroniği çözümleri sunuyoruz.",
    localHighlights: [
      "Didim–Kuşadası aksında düzenli servis rotası",
      "Tüm büyük marine ses ve seyir markalarında orijinal tedarik",
    ],
    commonYachtBrands: ["beneteau", "jeanneau", "bavaria-yachts", "dufour-yachts", "azimut-yachts"],
    typicalAudioSystems: ["Fusion Apollo", "JL Audio", "Rockford Fosgate"],
  },
  {
    slug: "ic-cesme-marina",
    name: "IC Çeşme Marina & Port Alaçatı",
    shortName: "Çeşme & Alaçatı",
    city: "Çeşme / İzmir",
    regionGroup: "İzmir, Çeşme & Kuşadası",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "Planlı Ege Bölge Ekibi",
    maxLength: "60m Superyat Kapasitesi",
    summary:
      "IC Çeşme Marina ve Port Alaçatı'daki lüks motoryat ve yelkenliler için Rockford Fosgate, JL Audio, Yamaha, Control4, FLIR ve Starlink Maritime anahtar teslim kurulum hizmeti veriyoruz.",
    localHighlights: [
      "Çeşme ve Alaçatı yaz sezonu öncesi yerinde keşif ve montaj",
      "Yüksek rüzgarlı Kuzey Ege koşullarına özel IP67 marine ekipman",
    ],
    commonYachtBrands: ["ferretti-yachts", "azimut-yachts", "sunseeker", "princess-yachts", "beneteau", "prestige-yachts"],
    typicalAudioSystems: ["Rockford Fosgate M2", "JL Audio M6", "Yamaha MusicCast", "Control4"],
  },
  {
    slug: "teos-marina-sigacik",
    name: "Teos Marina (Sığacık)",
    shortName: "Teos Marina",
    city: "Seferihisar / İzmir",
    regionGroup: "İzmir, Çeşme & Kuşadası",
    serviceTier: "Hızlı Ege Bölge Servisi",
    responseTime: "Planlı Ege Bölge Ekibi",
    maxLength: "480 Bağlama & Kışlama",
    summary:
      "Sığacık Teos Marina'daki yelkenli ve motoryatlar için B&G/Simrad seyir sistemleri, otopilot, Ajax tekne alarmı ve marine ses montajı hizmetleri sunuyoruz.",
    localHighlights: [
      "Yelkenli tekneler için rüzgar sensörü, otopilot ve harita güncelleme",
      "Kışlayan teknelere uzaktan izlenebilir Ajax & Axis güvenlik",
    ],
    commonYachtBrands: ["beneteau", "dufour-yachts", "bavaria-yachts", "hanse-yachts", "jeanneau"],
    typicalAudioSystems: ["Fusion Apollo", "JL Audio M3/M6", "Rockford Fosgate"],
  },

  // Türkiye Geneli Proje & Refit Ağı
  {
    slug: "setur-kalamis-istanbul",
    name: "Setur Kalamış-Fenerbahçe & Ataköy Marina",
    shortName: "İstanbul Marinaları",
    city: "İstanbul",
    regionGroup: "Türkiye Geneli",
    serviceTier: "Türkiye Geneli Proje & Refit",
    responseTime: "Planlı Proje & Tuzla Tersane Ekibi",
    maxLength: "Megayat & Tuzla Tersaneleri",
    summary:
      "İstanbul Kalamış, Ataköy, Viaport Tuzla ve Tuzla tersanelerindeki süperyat projeleri için Control4/Crestron otomasyon, JL Audio/Rockford ses, FLIR, Axis ve köprüüstü elektroniği kurulumu sağlıyoruz.",
    localHighlights: [
      "Tuzla tersanelerinde yeni inşa süperyat elektronik projelendirme",
      "Bodrum & Ege sezonuna inen tekneler için kesintisiz garanti devamlılığı",
    ],
    commonYachtBrands: ["ferretti-yachts", "azimut-yachts", "sunseeker", "princess-yachts", "sanlorenzo", "feadship-superyat"],
    typicalAudioSystems: ["JL Audio M6", "Crestron & Control4", "Marantz / DALI", "Rockford Fosgate"],
  },
  {
    slug: "setur-antalya-marina",
    name: "Setur Antalya Marina & Kemer G Marina",
    shortName: "Antalya & Kemer",
    city: "Antalya",
    regionGroup: "Türkiye Geneli",
    serviceTier: "Türkiye Geneli Proje & Refit",
    responseTime: "Planlı Proje & Serbest Bölge Ekibi",
    maxLength: "Antalya Serbest Bölge Superyat Tersaneleri",
    summary:
      "Antalya Serbest Bölge süperyat tersaneleri, Setur Antalya ve Kemer G Marina'da yeni inşa ve refit tekneler için anahtar teslim ses, otomasyon, kamera, yangın ve seyir elektroniği mühendisliği sunuyoruz.",
    localHighlights: [
      "Antalya Serbest Bölge yeni inşa süperyatlara özel mühendislik ekibi",
      "Crestron, Control4, Marantz, DALI, FLIR ve Raymarine Axiom entegrasyonu",
    ],
    commonYachtBrands: ["feadship-superyat", "bodrum-gulet-custom", "sanlorenzo", "custom-line", "ferretti-yachts"],
    typicalAudioSystems: ["Crestron & Control4", "Marantz & DALI", "JL Audio M6", "Rockford Fosgate"],
  },
  {
    slug: "setur-kas-marina",
    name: "Setur Kaş Marina & Finike Marina",
    shortName: "Kaş & Finike",
    city: "Antalya",
    regionGroup: "Türkiye Geneli",
    serviceTier: "Türkiye Geneli Proje & Refit",
    responseTime: "Planlı Akdeniz Bölge Ekibi",
    maxLength: "60m+ Yat Kapasitesi",
    summary:
      "Kaş ve Finike marinalarında bağlı yat ve yelkenliler için Starlink deniz interneti, seyir elektroniği, güvenlik kamerası ve ses sistemi kurulum desteği sağlıyoruz.",
    localHighlights: [
      "Açık deniz geçişleri için Starlink, radar ve AIS/VHF çözümleri",
    ],
    commonYachtBrands: ["beneteau", "dufour-yachts", "lagoon-catamarans", "bavaria-yachts", "jeanneau"],
    typicalAudioSystems: ["Fusion Apollo", "JL Audio", "Rockford Fosgate"],
  },
  {
    slug: "setur-ayvalik-marina",
    name: "Setur Ayvalık Marina",
    shortName: "Ayvalık Marina",
    city: "Ayvalık / Balıkesir",
    regionGroup: "Türkiye Geneli",
    serviceTier: "Türkiye Geneli Proje & Refit",
    responseTime: "Planlı Kuzey Ege Ekibi",
    maxLength: "Kuzey Ege Bağlama & Çekek",
    summary:
      "Kuzey Ege'nin gözdesi Setur Ayvalık Marina'da bağlı teknelere marine elektronik tedarik, projelendirme ve yerinde montaj hizmeti veriyoruz.",
    localHighlights: [
      "Simrad, B&G, Lowrance ve Raymarine Axiom kurulum desteği",
    ],
    commonYachtBrands: ["beneteau", "jeanneau", "bavaria-yachts", "dufour-yachts"],
    typicalAudioSystems: ["Fusion Apollo", "Rockford Fosgate", "JL Audio"],
  },
];

export const MARINA_SERVICES: MarinaServiceDef[] = [
  {
    slug: "ses-sistemi-montaji",
    title: "Tekne & Yat Ses Sistemi Montajı",
    shortTitle: "Ses Sistemi Montajı",
    seoKeyword: "ses sistemi montajı",
    summary:
      "Rockford Fosgate, JL Audio, Marantz, DALI, Yamaha, Denon ve Fusion marine ses sistemlerinin tekne akustiğine özel projelendirilmesi, su geçirmez montajı ve DSP kalibrasyonu.",
    brands: ["Rockford Fosgate", "JL Audio", "Yamaha", "Marantz", "Denon", "DALI", "Fusion"],
    categories: ["Marine Ses Sistemleri"],
    deliverables: [
      "Açık güverte & flybridge için IP67/IP65 tuzlu su dayanımlı hoparlör montajı",
      "Salon ve VIP kabinler için Marantz, Denon, Yamaha ve DALI Hi-Fi akustik",
      "Çok bölgeli (Multi-Zone) bağımsız ses kontrolü ve Control4/MFD entegrasyonu",
      "DSP kalibrasyon ile titreşimsiz, dengeli bas ve kristal netliğinde tizler",
    ],
    faqs: [
      {
        q: "Tekne ses sistemi montajında hangi markalar önerilir?",
        a: "Açık güvertelerde tuzlu su ve UV dayanımı yüksek Rockford Fosgate Element Ready ve JL Audio M6 serisi; kapalı salon ve VIP kabinlerde ise Marantz, Denon, Yamaha MusicCast ve DALI Phantom serileri en yüksek performansı verir.",
      },
      {
        q: "Mevcut chartplotter veya Control4 üzerinden müzik yönetilebilir mi?",
        a: "Evet. Rockford Fosgate PMX-HTML, Fusion Apollo ve Control4/Crestron entegrasyonu sayesinde müziği doğrudan köprüüstü ekranından veya cep telefonunuzdan bölge bazlı yönetebilirsiniz.",
      },
    ],
  },
  {
    slug: "yamaha-ses-ve-av-servisi",
    title: "Yamaha MusicCast & AV Yat Ses Sistemi Servisi",
    shortTitle: "Yamaha Ses & AV Servisi",
    seoKeyword: "Yamaha ses sistemi servisi",
    summary:
      "Yamaha AVENTAGE, MusicCast çok bölgeli rack amfiler (XDA-QS5400RK) ve su sıçramasına dayanıklı dış mekan hoparlörlerinin teknelere özel kurulum, YPAO akustik kalibrasyon ve arıza servisi.",
    brands: ["Yamaha", "DALI", "Control4"],
    categories: ["Marine Ses Sistemleri"],
    deliverables: [
      "Yamaha RX-A6A AVENTAGE ve XDA-QS5400RK MusicCast yat içi kurulumu",
      "YPAO 3D mikrofon ölçümü ile salon ve kabin akustik kalibrasyonu",
      "Control4, Crestron ve AirPlay 2 çok odalı ses entegrasyonu",
      "Mevcut Yamaha yat ses sistemlerinde arıza tespiti ve yedek parça desteği",
    ],
    faqs: [
      {
        q: "Yamaha MusicCast yat içinde birden fazla kabinde bağımsız çalışır mı?",
        a: "Evet. Yamaha XDA-QS5400RK gibi 1U rack amfilerle tekne içinde 4 veya daha fazla bölgede birbirinden bağımsız müzik akışı ve ses seviyesi kontrolü sağlanır.",
      },
    ],
  },
  {
    slug: "control4-crestron-yat-otomasyonu",
    title: "Control4 & Crestron Akıllı Yat Otomasyonu",
    shortTitle: "Control4 & Crestron Otomasyon",
    seoKeyword: "yat otomasyonu Control4 Crestron",
    summary:
      "Motoryat ve superyatlarda aydınlatma, klima (HVAC), motorlu perde ve panjur, TV/ses ve güvenlik sistemlerinin Control4 CORE-5 veya Crestron CP4N ile tek dokunuşta yönetimi.",
    brands: ["Control4", "Crestron", "Victron Energy"],
    categories: ["Yat Otomasyonu", "Enerji & İzleme"],
    deliverables: [
      "Aydınlatma, iklimlendirme, motorlu perde & panjur senaryo kontrolü",
      "Kabin içi T4 / TSW-1070 duvar panelleri ve Halo Touch akıllı kumanda",
      "Teknede Kimse Yok / Gece Seyri / Hoş Geldin akıllı tekne modları",
      "Mevcut Control4 ve Crestron yat sistemlerinde yazılım güncelleme ve bakım",
    ],
    faqs: [
      {
        q: "Teknedeki perde, panjur, klima ve ses tek uygulamadan yönetilebilir mi?",
        a: "Evet. M/Y Primero, M/Y Aresya ve S/Y Ashleyrose 110 referanslarımızda uyguladığımız gibi tüm perde/panjur, aydınlatma, TV, ses ve kamera sistemleri Control4 veya Crestron üzerinden tek ekranda birleşir.",
      },
    ],
  },
  {
    slug: "kamera-ve-flir-termal-sistemleri",
    title: "FLIR Termal & Axis Marine Güvenlik Kamerası Montajı",
    shortTitle: "Kamera & FLIR Termal",
    seoKeyword: "tekne kamera ve FLIR termal sistemleri",
    summary:
      "Gece seyri için gyro-stabilize FLIR M364C / M232 termal kameralar ile güverte, iskele ve makine dairesi için paslanmaz Axis IP güvenlik kamerası sistemleri.",
    brands: ["FLIR", "Axis", "Raymarine"],
    categories: ["Termal & Güvenlik Kamerası"],
    deliverables: [
      "FLIR M364C / M232 termal gece görüş kamerası montajı ve MFD entegrasyonu",
      "Axis 316L paslanmaz marine PTZ ve dome IP kameralar",
      "Makine dairesi ısı/görüntü takibi ve cep telefonundan 7/24 canlı izleme",
      "NVR kayıt ve hareket/insan algılama bildirim kurulumu",
    ],
    faqs: [
      {
        q: "FLIR termal kamera mevcut Simrad veya Raymarine ekranıma bağlanır mı?",
        a: "Evet. FLIR M364C ve M232 kameralar Raymarine Axiom, Simrad NSS/NSO ve B&G Zeus ekranlarıyla doğrudan entegre çalışır.",
      },
    ],
  },
  {
    slug: "tekne-alarm-ve-yangin-sistemleri",
    title: "Ajax Tekne Alarmı, Sintine & Yangın Sistemleri",
    shortTitle: "Alarm & Yangın Sistemleri",
    seoKeyword: "tekne alarm ve yangın sistemi",
    summary:
      "Marinada veya kışlamada teknenizi 7/24 koruyan 4G LTE yedekli Ajax Hub 2 Plus akıllı tekne alarmı, sintine su baskını, sahil elektrik kesintisi ve makine dairesi yangın algılama sistemleri.",
    brands: ["Ajax", "Axis", "Victron Energy"],
    categories: ["Alarm & Yangın Sistemleri", "Termal & Güvenlik Kamerası"],
    deliverables: [
      "Ajax Hub 2 Plus (Çift SIM 4G + Ethernet) 12V DC tekne alarm merkezi",
      "Sintine su yükselmesi, kapak açılma ve sahil besleme kesintisi anlık mobil uyarı",
      "Makine dairesi ve kabinler için denizcilik normu duman, ısı ve CO yangın dedektörü",
      "Kamera doğrulamalı hareket sensörü ve uzaktan tekne güvenlik kontrolü",
    ],
    faqs: [
      {
        q: "Tekne marinada kışlarken sahil elektriği kesilirse haberim olur mu?",
        a: "Evet. Ajax alarm ve Victron izleme sistemleri sahil beslemesi kesildiğinde veya sintinede su yükseldiğinde cep telefonunuza anında bildirim gönderir.",
      },
    ],
  },
  {
    slug: "seyir-radar-ve-chartplotter",
    title: "Simrad, B&G, Lowrance & Raymarine Axiom Seyir Sistemleri",
    shortTitle: "Seyir, Radar & Axiom",
    seoKeyword: "tekne seyir radar chartplotter montajı",
    summary:
      "Motoryat, yelkenli ve balıkçı tekneleri için Simrad NSS/NSO, B&G Zeus³S/H5000, Lowrance HDS ve Raymarine Axiom 2 Pro/XL ekran, HALO/Cyclone radar ve sonar kurulumu.",
    brands: ["Simrad", "B&G", "Raymarine", "Lowrance"],
    categories: ["Chartplotter", "Radar", "Autopilot", "Sensörler", "Göstergeler"],
    deliverables: [
      "Simrad, B&G, Raymarine Axiom ve Lowrance köprüüstü tasarım & montajı",
      "HALO / Cyclone Pulse Compression radar ve VHF/AIS entegrasyonu",
      "C-MAP / Navionics harita kurulumu ve yazılım güncelleme",
      "Karina altı transducer ve NMEA 2000 ağ kalibrasyonu",
    ],
    faqs: [
      {
        q: "Eski köprüüstü ekranlarımı yeni Raymarine Axiom veya Simrad ile yenileyebilir miyim?",
        a: "Evet. Mevcut konsol kesimine uygun özel siyah pleksi/karbon panel tasarımıyla tüm ekran ve radar sisteminizi tek seferde modernize ediyoruz.",
      },
    ],
  },
  {
    slug: "starlink-ve-deniz-interneti",
    title: "Starlink Maritime, Peplink 5G & Deniz İnterneti Kurulumu",
    shortTitle: "Starlink & Deniz İnterneti",
    seoKeyword: "teknede Starlink deniz interneti kurulumu",
    summary:
      "Ege koylarında ve açık denizde kopmayan yüksek hızlı internet için Starlink Maritime Flat High Performance, Peplink 5G Dual-WAN router ve tekne içi Wi-Fi 6 ağ kurulumu.",
    brands: ["Starlink", "Peplink", "Intellian"],
    categories: ["Deniz İnterneti & Uydu"],
    deliverables: [
      "Starlink Maritime düz antenin marin ayak ve su geçirmez kablolama ile montajı",
      "Peplink MAX BR2 Pro ile 5G + Starlink otomatik geçişli (Failover) internet",
      "Misafir, mürettebat ve güvenlik kameraları için izole Wi-Fi VLAN ağı",
      "24V/12V DC doğrudan besleme dönüşümü (invertersiz yüksek verimlilik)",
    ],
    faqs: [
      {
        q: "Teknede Starlink seyir halindeyken ve koylarda kesintisiz çalışır mı?",
        a: "Evet. Starlink Maritime Flat High Performance anteni hareket halinde çalışmak üzere tasarlanmıştır; Peplink 5G ile birleştirildiğinde kıyı ve açık denizde sıfır kopma sağlar.",
      },
    ],
  },
  {
    slug: "yat-tv-ve-uydu-sistemleri",
    title: "Yat TV, Gizli Ayna TV & Intellian Uydu Sistemleri",
    shortTitle: "Yat TV & Uydu Sistemleri",
    seoKeyword: "yat TV uydu anteni montajı",
    summary:
      "Kabinlere özel gizli Ayna TV, motorlu asansörlü yat televizyonları, Intellian uydu TV antenleri ve Crestron/Control4 merkezi IPTV dağıtımı.",
    brands: ["Intellian", "Control4", "Crestron"],
    categories: ["Deniz İnterneti & Uydu", "Yat Otomasyonu"],
    deliverables: [
      "Intellian marine uydu TV anteni montajı ve yön kalibrasyonu",
      "Özel tasarım gizli Ayna TV ve motorlu TV lift entegrasyonu",
      "Apple TV, Netflix, Digiturk ve merkezi medya dağıtım altyapısı",
    ],
    faqs: [
      {
        q: "Kabinlerde yer kaplamayan gizli Ayna TV uygulaması yapıyor musunuz?",
        a: "Evet. Dağlarca Gulet ve birçok Bodrum motoryat projesinde özel ölçü gizli Ayna TV ve asansörlü TV sistemleri uyguluyoruz.",
      },
    ],
  },
  {
    slug: "rockford-fosgate-marine-ses",
    title: "Rockford Fosgate Marine Ses Sistemi & Servisi",
    shortTitle: "Rockford Fosgate Marine",
    seoKeyword: "Rockford Fosgate marine ses sistemi",
    summary:
      "Element Ready™ IP67 Rockford Fosgate M2/M1 hoparlör, subwoofer, M5 marine amfi ve PMX-8BB medya ünitelerinin yetkili tedarik ve montajı.",
    brands: ["Rockford Fosgate"],
    categories: ["Marine Ses Sistemleri"],
    deliverables: [
      "Rockford Fosgate M2 Color Optix™ RGB LED'li hoparlör & subwoofer kurulumu",
      "M5 serisi IPX6 marine amfi ve PMX-8BB / PMX-HTML ekran entegrasyonu",
      "S/Y Ashleyrose 110 gibi superyat referanslarıyla kanıtlanmış işçilik",
    ],
    faqs: [
      {
        q: "Rockford Fosgate hoparlörler tuzlu suya ve güneşe dayanıklı mı?",
        a: "Evet. Rockford Fosgate Element Ready™ serisi IP67 su geçirmezlik, UV koruma ve paslanmaz terminallerle doğrudan açık güverte kullanımı için üretilir.",
      },
    ],
  },
  {
    slug: "jl-audio-marine-ses",
    title: "JL Audio Marine Hoparlör, Subwoofer & Amfi Montajı",
    shortTitle: "JL Audio Marine Ses",
    seoKeyword: "JL Audio marine ses sistemi montajı",
    summary:
      "Yatçılık dünyasının referans markası JL Audio M6/M3 hoparlör, Infinite-Baffle subwoofer ve MVi DSP amfilerinin projelendirme ve montajı.",
    brands: ["JL Audio"],
    categories: ["Marine Ses Sistemleri"],
    deliverables: [
      "JL Audio M6-880X ve M6-10IB güverte ses ve bas sistemi kurulumu",
      "MVi DSP amfilerle TüN® dijital akustik kalibrasyon",
      "M/Y Aresya (Azimut 100 Grande) gibi güncel referans deneyimi",
    ],
    faqs: [
      {
        q: "JL Audio M6 serisi kaç metrelik tekneler için uygundur?",
        a: "10 metrelik sürat teknelerinden 70 metrelik megayatlara kadar her boyutta açık güverte ses standardı olarak uygulanmaktadır.",
      },
    ],
  },
  {
    slug: "otopilot-ve-nmea2000-servisi",
    title: "Otopilot, Sensör & NMEA 2000 Ağ Kurulumu ve Servisi",
    shortTitle: "Otopilot & NMEA 2000",
    seoKeyword: "tekne otopilot NMEA 2000 servisi",
    summary:
      "Simrad AP44/AP48/NAC-3, B&G H5000 otopilot, Precision-9 pusula, dümen açısı sensörü ve NMEA 2000 omurga ağının kurulum, kalibrasyon ve arıza servisi.",
    brands: ["Simrad", "B&G", "Victron Energy"],
    categories: ["Autopilot", "Sensörler", "Enerji & İzleme"],
    deliverables: [
      "Hidrolik / mekanik otopilot pompa, bilgisayar ve kontrol ünitesi montajı",
      "Deniz testi (Sea Trial) ile pusula ve otopilot hassas kalibrasyonu",
      "NMEA 2000 omurga ağı arıza tespiti ve Victron enerji verisi aktarımı",
    ],
    faqs: [
      {
        q: "Otopilot rota tutmuyor veya pusula sapması yapıyor, yerinde servis veriyor musunuz?",
        a: "Evet. Bodrum merkez ve Ege marinalarında yerinde NMEA 2000 test cihazlarıyla sensör, pusula ve hidrolik ünite kalibrasyonu yapıyoruz.",
      },
    ],
  },
  {
    slug: "periyodik-bakim-ve-refit-elektronik",
    title: "Yat Refit, Kışlama & Anahtar Teslim Elektronik Yenileme",
    shortTitle: "Refit & Elektronik Yenileme",
    seoKeyword: "yat refit elektronik yenileme",
    summary:
      "Tersane ve kışlama dönemlerinde motoryat, yelkenli ve guletlerin tüm seyir, ses, otomasyon, kamera, alarm, yangın ve enerji sistemlerinin anahtar teslim yenilenmesi.",
    brands: ["Simrad", "B&G", "Raymarine", "Control4", "Crestron", "FLIR", "Axis", "Ajax", "Victron Energy"],
    categories: ["Chartplotter", "Yat Otomasyonu", "Marine Ses Sistemleri", "Termal & Güvenlik Kamerası", "Alarm & Yangın Sistemleri"],
    deliverables: [
      "Mevcut tüm tekne elektroniğinin mühendislik raporuyla denetlenmesi",
      "Sıfırdan marin standartlı kablolama, etiketleme ve şema teslimi",
      "Almasarrah 44m, M/Y Primero 34m ve M/Y JOY 70m seviyesinde refit tecrübesi",
    ],
    faqs: [
      {
        q: "Kışlama dönemindeki refit projeleri için ne zaman keşif yaptırmalıyız?",
        a: "Ekipman tedarik ve tersane takviminin aksamaması için refit başlangıcından 3–6 hafta önce ücretsiz yerinde keşif planlamanızı öneriyoruz.",
      },
    ],
  },
];

export function getMarinaBySlug(slug: string): MarinaInfo | undefined {
  return TURKEY_MARINAS.find((m) => m.slug === slug);
}

export function getMarinaServiceBySlug(slug: string): MarinaServiceDef | undefined {
  return MARINA_SERVICES.find((s) => s.slug === slug);
}
