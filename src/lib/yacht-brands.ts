export interface YachtBrandProfile {
  slug: string;
  name: string;
  shortName: string;
  segment: "Motoryat" | "Yelkenli" | "Katamaran" | "Süperyat" | "Gulet & Custom";
  origin: string;
  popularModels: string[];
  primaryMarinas: string[];
  oemAudioSystems: string[];
  oemNavAndAutomation: string[];
  recommendedUpgrades: string[];
  commonAegeanIssues: string[];
  summary: string;
  captainNote: string;
  englishKeywords: string[];
  matchingProductBrands: string[];
  relatedProjectSlug?: string;
  faqs: Array<{ q: string; a: string }>;
}

export const YACHT_BRANDS: YachtBrandProfile[] = [
  {
    slug: "ferretti-yachts",
    name: "Ferretti Yachts",
    shortName: "Ferretti",
    segment: "Motoryat",
    origin: "İtalya (Ferretti Group)",
    popularModels: ["Ferretti 500", "Ferretti 580", "Ferretti 670", "Ferretti 720", "Ferretti 780", "Ferretti 860", "Ferretti 1000"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-turgutreis", "turunc-marina-marmaris", "d-marin-gocek", "d-marin-didim"],
    oemAudioSystems: [
      "Fusion Apollo / MS-RA770 çok bölgeli OEM marine kaynak ünitesi",
      "JL Audio & Sonance dış mekan / flybridge hoparlör paketleri",
      "Videoworks / Harman / Denon salon sinema ve AV dağıtım rack'leri",
    ],
    oemNavAndAutomation: [
      "Simrad NSO / NSS evo3S cam köprüüstü (Glass Bridge)",
      "Naviop Loop izleme, tank/akü ve dijital şalt otomasyonu",
      "FLIR termal kamera & AIS / HALO radar entegrasyonu",
    ],
    recommendedUpgrades: [
      "Flybridge ve baş güverte için JL Audio M6 + MVi DSP veya Rockford Fosgate M2 Element Ready yükseltmesi",
      "Salon ve master kabin için Marantz CINEMA / Denon AVR + DALI Phantom gizli tavan Hi-Fi akustik",
      "Control4 CORE-5 veya Crestron CP4N ile perde, panjur, klima, aydınlatma ve AV tek ekran kontrolü",
      "Starlink Maritime + Peplink 5G Dual-WAN kesintisiz deniz interneti ve Axis 316L IP kamera",
    ],
    commonAegeanIssues: [
      "Yüksek Ege sıcaklığında kapalı AV dolabındaki OEM amfilerin termal korumaya geçmesi",
      "Tuzlu su ve UV nedeniyle flybridge / baş güverte OEM hoparlör körüklerinin sertleşmesi",
      "Naviop Loop veya salon AV matrix ekranlarında yazılım donması ve NMEA 2000 haberleşme kopmaları",
      "Eski uydu TV / 4G router altyapısının Yalıkavak–Göcek–Turunç koylarında çekim kaybı",
    ],
    summary:
      "Yalıkavak Marina, Milta Bodrum Marina ve Turunç–Göcek hattında en yoğun bulunan İtalyan lüks motoryat markalarından Ferretti Yachts için fabrika çıkışı Naviop, Simrad, Fusion, JL Audio ve Sonance sistemlerine tam uyumlu servis, arıza tespiti ve VIP ses/otomasyon yükseltmeleri sunuyoruz.",
    captainNote:
      "Ferretti kaptanları ve başmühendisleri için Simrad + Naviop omurgasına zarar vermeden aynı gün Yalıkavak ve Bodrum'da yerinde teşhis, AV rack soğutma/yenileme ve sezon öncesi sea-trial kalibrasyonu sağlıyoruz.",
    englishKeywords: [
      "Ferretti Yachts electronics service Bodrum",
      "Ferretti audio upgrade Yalikavak Marina",
      "Ferretti Naviop Simrad repair Turkey",
      "Ferretti JL Audio Sonance Control4 refit",
    ],
    matchingProductBrands: ["Simrad", "JL Audio", "Rockford Fosgate", "Control4", "Crestron", "Marantz", "Denon", "FLIR", "Axis", "Starlink"],
    faqs: [
      {
        q: "Ferretti Yachts teknemizdeki fabrika çıkışı ses sistemini JL Audio veya Marantz/DALI ile yükseltebilir miyiz?",
        a: "Evet. Mevcut kesim çaplarına ve mobilya mimarisine birebir uyan JL Audio M6/MVi DSP güverte paketleri ve Marantz/DALI salon Hi-Fi sistemleriyle Ferretti'nin orijinal estetiğini bozmadan çok daha yüksek ve net ses elde ediyoruz.",
      },
      {
        q: "Yalıkavak Marina'daki Ferretti teknemizin Naviop / Simrad köprüüstü veya ses arızasına ne kadar sürede müdahale edersiniz?",
        a: "Marinsis × BilCELL Bodrum merkez ekibimiz Yalıkavak Marina, Milta Bodrum ve D-Marin Turgutreis'e 2–4 saat içinde mobil servis aracıyla ulaşmaktadır.",
      },
    ],
  },
  {
    slug: "beneteau",
    name: "Beneteau",
    shortName: "Beneteau",
    segment: "Yelkenli",
    origin: "Fransa (Groupe Beneteau)",
    popularModels: ["Oceanis 40.1 / 46.1 / 51.1 / Yacht 54 & 60", "First 44 / 53", "Swift Trawler 41 / 48 / Grand Trawler 62", "Gran Turismo 41 / 45", "Antares 11 / 12"],
    primaryMarinas: ["milta-bodrum-marina", "turunc-marina-marmaris", "d-marin-turgutreis", "yalikavak-marina", "d-marin-gocek", "netsel-marmaris-marina"],
    oemAudioSystems: [
      "Fusion MS-RA70N / MS-RA210 / Apollo RA770 marine müzik sistemi",
      "Fusion XS / Signature serisi kokpit ve salon hoparlörleri",
      "NMEA 2000 üzerinden B&G veya Raymarine MFD ses kontrol entegrasyonu",
    ],
    oemNavAndAutomation: [
      "Oceanis & First yelkenlilerde B&G Zeus³S, Triton², H5000 ve rüzgar sensörü",
      "Swift Trawler, Gran Turismo & Antares serilerinde Raymarine Axiom veya Simrad NSS",
      "Seanapps / Ship Control tekne izleme ve dijital şalt altyapısı",
    ],
    recommendedUpgrades: [
      "Kokpit ve güneşlenme alanı için JL Audio M6 / M3 veya Rockford Fosgate Element Ready ses + subwoofer paketi",
      "B&G Zeus³S / HALO20+ radar, WS310/WS320 kablosuz rüzgar sensörü ve otopilot kalibrasyonu",
      "Ajax Hub 2 Plus 4G akıllı tekne alarmı, sintine sensörü ve Axis IP güvenlik kamerası",
      "Starlink Maritime + Peplink 5G internet ve Victron Cerbo GX akü/enerji izleme",
    ],
    commonAegeanIssues: [
      "Charter ve yoğun sezon kullanımında kokpit Fusion hoparlörlerinde su/tuz korozyonu ve ses cızırtısı",
      "Direk tepesi B&G rüzgar sensörü (MHU) veya NMEA 2000 omurga hattında bağlantı oksitlenmesi",
      "Otopilot pusula sapması ve uzun seyirlerde akü voltaj düşümü kaynaklı elektronik resetlenmesi",
    ],
    summary:
      "Bodrum Marina, Turunç Marina, Göcek ve Marmaris'te en yaygın yelkenli ve motoryat markası olan Beneteau (Oceanis, First, Swift Trawler, Gran Turismo, Antares) için B&G/Simrad/Axiom yetkili servis, ses sistemi yükseltme, alarm ve enerji çözümleri sunuyoruz.",
    captainNote:
      "Beneteau sahipleri, kaptanları ve charter filoları için B&G direk sensörü değişiminden komple JL Audio/Rockford ses ve Ajax alarm kurulumuna kadar stoktan hızlı parça ve yerinde montaj sağlıyoruz.",
    englishKeywords: [
      "Beneteau electronics service Bodrum",
      "Beneteau Oceanis B&G service Turkey",
      "Beneteau audio upgrade Turunc Marina",
      "Beneteau Swift Trawler Simrad Axiom Bodrum",
    ],
    matchingProductBrands: ["B&G", "Simrad", "Raymarine", "JL Audio", "Rockford Fosgate", "Fusion", "Ajax", "Victron Energy", "Starlink"],
    faqs: [
      {
        q: "Beneteau Oceanis yelkenlimizdeki standart Fusion ses sistemini güçlendirmek mümkün mü?",
        a: "Evet. Mevcut Fusion Apollo veya yeni Rockford Fosgate/JL Audio DSP amfi + subwoofer eklemesiyle kokpit ve salonda bağımsız kontrollü, temiz ve güçlü marine ses sistemi kuruyoruz.",
      },
      {
        q: "Beneteau yelkenlilerde B&G direk tepesi rüzgar sensörü ve otopilot arızalarına bakıyor musunuz?",
        a: "Evet. Marinsis B&G yetkili ürün ve servis tecrübesiyle WS310/WS320 sensörleri, Zeus³S ekranları ve NAC-3 otopilot sistemlerini yerinde test edip kalibre ediyoruz.",
      },
    ],
  },
  {
    slug: "dufour-yachts",
    name: "Dufour Yachts",
    shortName: "Dufour",
    segment: "Yelkenli",
    origin: "Fransa (Fountaine Pajot Group)",
    popularModels: ["Dufour 37", "Dufour 41", "Dufour 44", "Dufour 470", "Dufour 530", "Dufour 56 Exclusive", "Dufour 61"],
    primaryMarinas: ["turunc-marina-marmaris", "milta-bodrum-marina", "d-marin-gocek", "netsel-marmaris-marina", "ece-saray-fethiye-marina", "d-marin-turgutreis"],
    oemAudioSystems: [
      "Fusion MS-RA70 / Apollo RA670 marine stereo ünitesi",
      "Kokpit ve salon standart marine hoparlör seti (2 bölge)",
      "Bluetooth / NMEA 2000 temel medya bağlantısı",
    ],
    oemNavAndAutomation: [
      "Raymarine Axiom 9/12/Pro veya B&G Zeus³S çift dümen konsolu",
      "Raymarine Evolution EV-400 / B&G otopilot ve rüzgar göstergeleri",
      "Standart 12V/24V servis akü ve sahil besleme paneli",
    ],
    recommendedUpgrades: [
      "Kokpit, kıç platform (barbekü alanı) ve salon için 3 bölgeli JL Audio M6 / Rockford Fosgate marine ses ve gizli subwoofer",
      "Raymarine Axiom 2 Pro veya B&G Zeus³S ekran, radar ve AIS transponder entegrasyonu",
      "Ajax 4G tekne alarmı, sintine su sensörü ve Axis marine kamera ile uzaktan izleme",
      "Starlink Maritime deniz interneti ve Victron Energy akıllı enerji/akü yönetimi",
    ],
    commonAegeanIssues: [
      "Dufour kokpit ve kıç platformda açık hava müzik dinlerken standart OEM hoparlörlerin yetersiz bas ve ses seviyesi vermesi",
      "Yoğun charter/sezon kullanımında Raymarine/B&G rüzgar ve derinlik sensörlerinde kalibrasyon kayması",
      "Kışlama döneminde sahil elektriği kesintisi ve sintine takibinin uzaktan yapılamaması",
    ],
    summary:
      "Turunç Marina, Marmaris, Göcek ve Bodrum koylarının en popüler yelkenlilerinden Dufour Yachts (37'den 61'e tüm seriler) için ses sistemi güçlendirme, Raymarine Axiom & B&G seyir elektroniği, otopilot, Starlink ve Ajax akıllı tekne güvenliği sunuyoruz.",
    captainNote:
      "Dufour sahipleri ve charter kaptanları için özellikle açık kıç platform ve kokpitte dengeli akustik sağlayan IP67 marine ses paketleri ile sezon ortası hızlı elektrik-elektronik arıza desteği veriyoruz.",
    englishKeywords: [
      "Dufour Yachts audio upgrade Turkey",
      "Dufour electronics repair Turunc Marina",
      "Dufour Raymarine B&G service Bodrum Gocek",
      "Dufour Fusion JL Audio installation Marmaris",
    ],
    matchingProductBrands: ["Raymarine", "B&G", "JL Audio", "Rockford Fosgate", "Fusion", "Ajax", "Victron Energy", "Starlink"],
    faqs: [
      {
        q: "Dufour 470 / 530 teknemizde kıç platform ve kokpite özel ses sistemi kurabilir misiniz?",
        a: "Evet. Dufour'un açık kıç yaşam alanı ve kokpiti için suya ve güneşe tam dayanıklı JL Audio veya Rockford Fosgate hoparlör + marine amfi ile 3 bölgeli bağımsız ses kontrolü kuruyoruz.",
      },
      {
        q: "Turunç Marina veya Marmaris'teki Dufour teknemize yerinde servis gönderiyor musunuz?",
        a: "Evet. Bodrum merkezli mobil mühendislik ekibimiz Turunç Marina, Marmaris, Göcek ve Fethiye hattında 24 saat içinde yerinde servis ve montaj hizmeti sunmaktadır.",
      },
    ],
  },
  {
    slug: "azimut-yachts",
    name: "Azimut Yachts",
    shortName: "Azimut",
    segment: "Motoryat",
    origin: "İtalya (Azimut|Benetti Group)",
    popularModels: ["Azimut Fly 53 / 60 / 68 / 72 / 78", "Azimut S6 / S7 / S8 / S10", "Azimut Magellano 60 / 66 / 30M", "Azimut Grande 27M / 32M / 36M / 100 Grande"],
    primaryMarinas: ["yalikavak-marina", "d-marin-didim", "milta-bodrum-marina", "d-marin-gocek", "turunc-marina-marmaris", "netsel-marmaris-marina"],
    oemAudioSystems: [
      "JL Audio / Fusion Apollo dış güverte ses sistemleri",
      "Denon / Marantz / Bang & Olufsen salon ve master kabin AV sistemleri",
      "Apple TV / AirPlay 2 çok bölgeli eğlence altyapısı",
    ],
    oemNavAndAutomation: [
      "Raymarine Axiom / Garmin / Simrad köprüüstü navigasyon",
      "Control4 / Crestron / Raymarine YachtSense dijital kontrol",
      "FLIR termal kamera & Axis / Raymarine IP güverte kameraları",
    ],
    recommendedUpgrades: [
      "D-Marin Didim'deki M/Y Aresya (Azimut 100 Grande Large) referansımızdaki gibi komple JL Audio + Denon + Control4 ses ve otomasyon",
      "Motorlu perde/panjur, klima, aydınlatma ve gizli TV Control4 tek dokunuş entegrasyonu",
      "FLIR M364C termal gece görüş ve Axis 316L paslanmaz makine dairesi / güverte kameraları",
      "Starlink Maritime + Peplink MAX BR2 Pro 5G Dual-WAN çok katlı Wi-Fi ağı",
    ],
    commonAegeanIssues: [
      "Çok bölgeli salon/flybridge ses sistemlerinde AirPlay / Wi-Fi kopmaları ve senkron kayması",
      "Control4 veya OEM otomasyon işlemcisinde eski yazılım nedeniyle iPad/telefon kontrol sorunları",
      "Yüksek hızda seyir yapan Azimut S ve Fly serilerinde eski radar/kamera stabilizasyon eksikleri",
    ],
    summary:
      "D-Marin Didim'de M/Y Aresya (Azimut 100 Grande Large) projesinde JL Audio, Denon ve Control4 sistemlerini anahtar teslim kuran Marinsis, Yalıkavak, Bodrum, Didim ve Göcek'teki tüm Azimut Fly, S, Magellano ve Grande serilerinin uzman elektronik partneridir.",
    captainNote:
      "Azimut 100 Grande Large saha tecrübemizle Azimut'un kablo kanalları, AV dolapları ve Control4/Raymarine mimarisine hakimiz; kesintisiz sezon operasyonu için hızlı yerinde destek sağlıyoruz.",
    englishKeywords: [
      "Azimut Yachts Control4 audio Bodrum",
      "Azimut JL Audio Denon service Yalikavak",
      "Azimut Grande electronics refit Didim Turkey",
    ],
    matchingProductBrands: ["JL Audio", "Denon", "Control4", "Raymarine", "FLIR", "Axis", "Starlink", "Peplink"],
    relatedProjectSlug: "my-aresya-azimut-100-grande-large",
    faqs: [
      {
        q: "Azimut motoryat referansınız var mı?",
        a: "Evet. D-Marin Didim'de bulunan M/Y Aresya (Azimut 100 Grande Large) projesinde JL Audio & Denon ses sistemleri, Control4 otomasyon, TV ve yüksek hızlı deniz interneti altyapısını başarıyla teslim ettik.",
      },
    ],
  },
  {
    slug: "sunseeker",
    name: "Sunseeker",
    shortName: "Sunseeker",
    segment: "Motoryat",
    origin: "İngiltere",
    popularModels: ["Predator 55 / 65 / 75", "Manhattan 55 / 68", "Sunseeker 76 / 88 / 90 Ocean / 100 Yacht"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-gocek", "turunc-marina-marmaris", "d-marin-turgutreis"],
    oemAudioSystems: [
      "Sonance Extreme marine & gizli mimari hoparlörler",
      "Fusion Apollo / Sonos / Marantz çok bölgeli ses sistemi",
      "JL Audio yüksek güçlü kıç kokpit ve flybridge subwoofer paketleri",
    ],
    oemNavAndAutomation: [
      "Simrad NSO / NSS evo3S cam köprüüstü ve HALO radar",
      "CZone / EmpirBus dijital şalt ve Crestron/Control4 AV otomasyonu",
    ],
    recommendedUpgrades: [
      "Sonance / DALI mimari salon akustiği + JL Audio M6 / Rockford Fosgate açık güverte ses yükseltmesi",
      "Simrad köprüüstü yenileme, FLIR M364C gece görüş ve Axis 316L güvenlik kameraları",
      "Control4 veya Crestron ile tüm kabin TV, ses, perde ve iklimlendirme tek merkezde toplama",
    ],
    commonAegeanIssues: [
      "Eski Sonos/AV bileşenlerinin deniz neminden korozyona uğraması ve uygulama uyumsuzluğu",
      "Simrad ekran ve CZone dijital şalt arasında NMEA 2000 haberleşme hataları",
    ],
    summary:
      "Yalıkavak Marina ve Bodrum'un en popüler performans motoryatlarından Sunseeker Predator, Manhattan ve Yacht serileri için Simrad köprüüstü, JL Audio/Sonance/Marantz ses, Control4/Crestron otomasyon ve FLIR/Axis güvenlik çözümleri sunuyoruz.",
    captainNote:
      "Sunseeker'ın Simrad + CZone + AV rack yapısını iyi bilen Bodrum ekibimizle Yalıkavak ve Göcek'te aynı gün teknik destek veriyoruz.",
    englishKeywords: [
      "Sunseeker electronics service Yalikavak Marina",
      "Sunseeker Simrad Sonance audio repair Bodrum",
      "Sunseeker Control4 Crestron refit Turkey",
    ],
    matchingProductBrands: ["Simrad", "JL Audio", "Rockford Fosgate", "Marantz", "DALI", "Control4", "Crestron", "FLIR", "Axis"],
    faqs: [
      {
        q: "Sunseeker'daki eski Sonos veya Fusion ses sistemini Control4/JL Audio ile yenileyebilir miyiz?",
        a: "Evet. Mevcut hoparlör kesimlerini koruyarak çok bölgeli, tek uygulamadan yönetilen JL Audio, Marantz ve Control4 tabanlı kararlı marine ses mimarisine geçiriyoruz.",
      },
    ],
  },
  {
    slug: "princess-yachts",
    name: "Princess Yachts",
    shortName: "Princess",
    segment: "Motoryat",
    origin: "İngiltere",
    popularModels: ["V50 / V55 / V65", "F50 / F55 / F65", "Y72 / Y85 / Y95", "X80 / X95"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-gocek", "d-marin-turgutreis", "turunc-marina-marmaris"],
    oemAudioSystems: [
      "Naim Audio for Princess (salon & master kabin Hi-Fi)",
      "Fusion Apollo / JL Audio flybridge ve kokpit ses paketleri",
    ],
    oemNavAndAutomation: [
      "Raymarine Axiom / Garmin cam köprüüstü ve radar",
      "Böning / CZone dijital izleme & AV otomasyon",
    ],
    recommendedUpgrades: [
      "Naim / Marantz / DALI salon Hi-Fi kalitesini tamamlayan JL Audio M6 veya Yamaha MusicCast çok bölgeli güverte sesi",
      "Control4 ile perde, panjur, klima, TV ve Naim/Marantz müzik kontrolü",
      "Starlink Maritime + Peplink 5G ve Axis/FLIR gece seyir & güvenlik",
    ],
    commonAegeanIssues: [
      "Flybridge ve baş güneşlenme hoparlörlerinde yüksek UV kaynaklı performans kaybı",
      "Yüksek hızlı seyirlerde uydu TV sinyal kaybı — Starlink Maritime ile kalıcı çözüm",
    ],
    summary:
      "Princess V, F, Y ve X serisi motoryatlar için Naim/Fusion/JL Audio ses iyileştirme, Raymarine Axiom köprüüstü, Control4 otomasyon, Starlink internet ve Axis/FLIR güvenlik sistemleri kuruyoruz.",
    captainNote:
      "Princess'in rafine iç mimarisine ve yüksek parlak ahşap işçiliğine tam saygılı, iz bırakmayan kablolama ve profesyonel AV rack mühendisliği sunuyoruz.",
    englishKeywords: [
      "Princess Yachts audio electronics Bodrum",
      "Princess Naim JL Audio upgrade Yalikavak",
      "Princess Raymarine Axiom service Turkey",
    ],
    matchingProductBrands: ["Raymarine", "JL Audio", "Marantz", "DALI", "Yamaha", "Control4", "FLIR", "Axis", "Starlink"],
    faqs: [
      {
        q: "Princess teknemizdeki Naim salon ses sistemiyle dış güverte sesini senkronize edebilir misiniz?",
        a: "Evet. Control4 veya AirPlay 2 / Yamaha MusicCast köprüsü ile salon ve açık güverte sesini gecikmesiz ve bölge bazlı senkronize ediyoruz.",
      },
    ],
  },
  {
    slug: "riva-yachts",
    name: "Riva Yachts",
    shortName: "Riva",
    segment: "Süperyat",
    origin: "İtalya (Ferretti Group)",
    popularModels: ["Rivamare", "Dolceriva", "68' Diable", "76' Perseo Super", "88' Folgore", "102' Corsaro Super", "110' Dolcevita"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-gocek", "d-marin-turgutreis"],
    oemAudioSystems: [
      "JL Audio / Sonance özel boyalı veya gizli marine hoparlörler",
      "Fusion Apollo / Videoworks / Crestron üst düzey AV",
    ],
    oemNavAndAutomation: [
      "Simrad NSO cam köprüüstü & Naviop Loop otomasyon",
      "Crestron / Control4 kabin kontrol sistemleri",
    ],
    recommendedUpgrades: [
      "Görünmez mimari DALI Phantom tavan hoparlörleri ve Marantz/Denon odyofil amplifikasyon",
      "Crestron CP4N / Control4 ile gizli TV lift, perde ve ambiyans aydınlatma kontrolü",
      "Starlink Maritime alçak profilli gizli montaj ve FLIR M364C termal kamera",
    ],
    commonAegeanIssues: [
      "Riva'nın ikonik maun/lake yüzeylerine zarar vermeden gizli akustik ve anten montajı ihtiyacı",
      "Naviop & Simrad yazılım güncellemeleri ve AV gecikme/senkron problemleri",
    ],
    summary:
      "Yalıkavak Marina'nın gözdesi Riva Yachts tekneleri için tasarım bütünlüğünü koruyan gizli mimari ses, Crestron/Control4 otomasyon, Simrad/Naviop servis ve Starlink Maritime çözümleri sunuyoruz.",
    captainNote:
      "Riva projelerinde sıfır görünür kablo, özel renk ızgara uyumu ve beyaz eldiven tersane/marina işçiliği standarttır.",
    englishKeywords: [
      "Riva Yachts electronics service Yalikavak",
      "Riva Simrad Naviop Crestron Bodrum Turkey",
    ],
    matchingProductBrands: ["Simrad", "JL Audio", "DALI", "Marantz", "Crestron", "Control4", "FLIR", "Starlink"],
    faqs: [
      {
        q: "Riva teknemizin estetiğini bozmadan Starlink ve ses yükseltmesi yapılabilir mi?",
        a: "Evet. Düşük profilli marin ayaklar, gizli kablo rotaları ve gömme mimari hoparlörlerle Riva tasarım çizgisine tam uyumlu montaj yapıyoruz.",
      },
    ],
  },
  {
    slug: "pershing-yachts",
    name: "Pershing Yachts",
    shortName: "Pershing",
    segment: "Süperyat",
    origin: "İtalya (Ferretti Group)",
    popularModels: ["Pershing 5X / 6X / 7X / 8X / 9X", "Pershing 70 / 82 / 108 / GTX116"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-turgutreis", "d-marin-gocek"],
    oemAudioSystems: [
      "Yüksek SPL çıkışlı JL Audio / Fusion / Sonance dış mekan ses sistemleri",
      "Videoworks / Denon / Marantz salon sinema sistemleri",
    ],
    oemNavAndAutomation: [
      "Simrad yüksek hızlı cam köprüüstü, HALO radar & Naviop otomasyon",
      "Gece yüksek sürat seyri için FLIR termal kamera",
    ],
    recommendedUpgrades: [
      "40+ knot süratte rüzgar ve yüzey tahrik sesini aşan Rockford Fosgate M2 / JL Audio M6 + DSP yüksek SPL ses paketi",
      "FLIR M364C gyro-stabilize termal gece görüş ve Simrad HALO radar entegrasyonu",
      "Yüksek sürate dayanıklı Starlink Maritime Flat High Performance montajı",
    ],
    commonAegeanIssues: [
      "Yüksek hız titreşimi nedeniyle gevşeyen konektörler ve NMEA 2000 sensör kopmaları",
      "Açık kıç güvertede rüzgar altında zayıf kalan standart hoparlör çıkışı",
    ],
    summary:
      "Yüksek performanslı Pershing 5X–GTX116 serileri için titreşime dayanıklı marin kablolama, yüksek SPL Rockford Fosgate/JL Audio ses, FLIR gece görüş ve Simrad/Naviop teknik servisi sağlıyoruz.",
    captainNote:
      "45+ knot süratlerde sorunsuz çalışan marin kilitli konnektör ve gyro-stabilize kamera/anten montajında uzmanız.",
    englishKeywords: [
      "Pershing Yachts audio FLIR service Yalikavak",
      "Pershing Simrad Naviop support Bodrum Turkey",
    ],
    matchingProductBrands: ["Rockford Fosgate", "JL Audio", "Simrad", "FLIR", "Control4", "Crestron", "Starlink"],
    faqs: [
      {
        q: "Pershing gibi yüksek süratli motoryatlarda Starlink ve termal kamera sorunsuz çalışır mı?",
        a: "Evet. Flat High Performance Starlink anteni ve gyro-stabilize FLIR M364C kamera yüksek sürat ve dalga koşulları için özel olarak tasarlanmıştır.",
      },
    ],
  },
  {
    slug: "sanlorenzo",
    name: "Sanlorenzo",
    shortName: "Sanlorenzo",
    segment: "Süperyat",
    origin: "İtalya",
    popularModels: ["SL78 / SL86 / SL96A / SL106A", "SX76 / SX88 / SX100 / SX112", "SD90 / SD96 / SD118", "SP110"],
    primaryMarinas: ["yalikavak-marina", "d-marin-gocek", "milta-bodrum-marina", "d-marin-didim"],
    oemAudioSystems: [
      "Crestron / Sonance / Bowers & Wilkins / JL Audio özel projeli ses",
      "Merkezi AV rack (DM NVX, Marantz, Denon) ve Apple TV / IPTV dağıtımı",
    ],
    oemNavAndAutomation: [
      "Crestron Marine tam tekne otomasyonu (aydınlatma, perde, klima, AV)",
      "Raymarine / Simrad / Furuno entegre köprüüstü ve Axis CCTV",
    ],
    recommendedUpgrades: [
      "Crestron CP4N / TSW-1070 veya Control4 yükseltme, programlama ve iPad arayüz yenileme",
      "Beach club ve açık güverteler için JL Audio M6 / Rockford Fosgate + DALI salon akustiği",
      "Axis 316L paslanmaz marine PTZ kamera, makine dairesi termal/yangın izleme ve Starlink + Peplink",
    ],
    commonAegeanIssues: [
      "Kabin içi Crestron duvar panelleri ve AV matrix geçişlerinde gecikme veya arıza",
      "Beach club alanında suya maruz kalan ses ve ağ erişim noktalarının yenilenme ihtiyacı",
    ],
    summary:
      "Yalıkavak ve Göcek'in prestijli İtalyan süperyatı Sanlorenzo (SL, SX, SD, SP serileri) için Crestron/Control4 programlama, beach club ses yükseltmesi, Axis 316L güvenlik ve Starlink Maritime mühendisliği sunuyoruz.",
    captainNote:
      "Sanlorenzo ETO ve kaptanları için mevcut Crestron/AV şemasını bozmadan yerinde arıza tespiti, rack düzenleme ve yedek parça desteği sağlıyoruz.",
    englishKeywords: [
      "Sanlorenzo Crestron AV support Yalikavak",
      "Sanlorenzo yacht electronics engineer Bodrum Turkey",
    ],
    matchingProductBrands: ["Crestron", "Control4", "JL Audio", "DALI", "Marantz", "Axis", "FLIR", "Starlink", "Peplink"],
    faqs: [
      {
        q: "Sanlorenzo teknemizdeki Crestron otomasyon ve ses sistemine yerinde destek veriyor musunuz?",
        a: "Evet. Marinsis × BilCELL mühendislik ekibi Crestron CP4N/TSW, Control4 ve merkezi AV rack sistemlerinde Yalıkavak, Bodrum ve Göcek'te yerinde servis vermektedir.",
      },
    ],
  },
  {
    slug: "custom-line",
    name: "Custom Line",
    shortName: "Custom Line",
    segment: "Süperyat",
    origin: "İtalya (Ferretti Group)",
    popularModels: ["Navetta 30 / 33 / 37 / 42", "Custom Line 106' / 120' / 140'"],
    primaryMarinas: ["yalikavak-marina", "d-marin-gocek", "milta-bodrum-marina", "aganlar-yachts-bodrum"],
    oemAudioSystems: [
      "Videoworks / JL Audio / Sonance / Denon çok katlı süperyat AV",
      "Crestron / Control4 tüm güverte ve kabin eğlence kontrolü",
    ],
    oemNavAndAutomation: [
      "Simrad / Furuno köprüüstü, Naviop izleme & Crestron kabin otomasyonu",
      "FLIR termal kamera, Axis IP güvenlik ve VSAT / Starlink çift yedekli internet",
    ],
    recommendedUpgrades: [
      "Crestron & Control4 kabin otomasyonu, motorlu perde/panjur ve sinema odası yükseltmesi",
      "Starlink Maritime + Peplink Dual-WAN 5G + kurumsal Wi-Fi 6 VLAN (Misafir/Mürettebat/CCTV)",
      "Axis 316L marine kamera ağı ve yangın/alarm izleme entegrasyonu",
    ],
    commonAegeanIssues: [
      "Misafir/mürettebat Wi-Fi ağlarında bant genişliği tıkanması",
      "Çok katlı AV rack'lerde HDMI/NVX sinyal kaybı ve uzaktan kumanda senkron sorunları",
    ],
    summary:
      "30m–42m Custom Line Navetta ve Planing süperyatlar için Yalıkavak, Bodrum ve Göcek'te Crestron/Control4 AV otomasyon, JL Audio/Marantz ses, Axis güvenlik ve Starlink/Peplink kurumsal ağ çözümleri sunuyoruz.",
    captainNote:
      "Süperyat kaptanları ve konsiyerj acenteleri için beyaz eldiven öncelikli teknik ekip ve çok dilli sistem teslim dokümantasyonu sağlıyoruz.",
    englishKeywords: [
      "Custom Line superyacht AV service Yalikavak",
      "Custom Line Navetta electronics Turkey",
    ],
    matchingProductBrands: ["Crestron", "Control4", "JL Audio", "Marantz", "Simrad", "Axis", "FLIR", "Starlink", "Peplink"],
    faqs: [
      {
        q: "Custom Line Navetta süperyatımız için misafir ve mürettebat ayrı Wi-Fi + Starlink kurabilir misiniz?",
        a: "Evet. Peplink MAX BR2 Pro 5G + Starlink Maritime ile misafir, mürettebat ve güvenlik kameralarını ayrı VLAN'larda yöneten kurumsal deniz ağı kuruyoruz.",
      },
    ],
  },
  {
    slug: "lagoon-catamarans",
    name: "Lagoon Catamarans",
    shortName: "Lagoon",
    segment: "Katamaran",
    origin: "Fransa (Groupe Beneteau)",
    popularModels: ["Lagoon 40 / 42 / 46 / 50 / 51 / 55", "Lagoon Sixty 5 / Seventy 7"],
    primaryMarinas: ["milta-bodrum-marina", "turunc-marina-marmaris", "d-marin-gocek", "netsel-marmaris-marina", "ece-saray-fethiye-marina", "d-marin-turgutreis"],
    oemAudioSystems: [
      "Fusion Apollo / MS-RA70 çok bölgeli ses (salon + kıç kokpit + flybridge)",
      "Fusion XS / JL Audio (Sixty 5 / Seventy 7 opsiyon) hoparlörler",
    ],
    oemNavAndAutomation: [
      "B&G Zeus³S, Triton², H5000 ve rüzgar/derinlik sensörleri",
      "Seanapps / Victron akü & solar izleme sistemleri",
    ],
    recommendedUpgrades: [
      "Kıç kokpit, flybridge, baş oturma alanı ve salon için 4 bölgeli JL Audio M6 / Rockford Fosgate marine ses & subwoofer",
      "B&G Zeus³S + HALO20+ radar, otopilot ve 360° yanaşma kamerası (Axis/Simrad)",
      "Starlink Maritime düz anten (bimini/hardtop üstü) ve Victron Cerbo GX solar/lityum izleme",
      "Ajax 4G tekne alarmı, çift gövde sintine sensörü ve uzaktan kamera takibi",
    ],
    commonAegeanIssues: [
      "Katamaranların geniş açık alanlarında (baş güverte + flybridge + kıç kokpit) standart 2 bölgeli OEM sesin yetersiz kalması",
      "Yüksek direk ve iki gövde arası uzun kablo hatlarında NMEA 2000 voltaj düşümü",
      "İki ayrı gövdede sintine ve akü takibinin tek ekranda görülmemesi",
    ],
    summary:
      "Bodrum, Turunç Marina, Göcek, Marmaris ve Fethiye'de en çok tercih edilen katamaran markası Lagoon (40'tan Seventy 7'ye) için 4 bölgeli marine ses, B&G seyir/otopilot, Victron enerji, Starlink ve yanaşma kamerası çözümleri sunuyoruz.",
    captainNote:
      "Lagoon katamaranlarda baş güverte + flybridge + kıç kokpit 4 bağımsız ses bölgesi ve çift gövde sintine/enerji izleme projelerinde geniş saha tecrübesine sahibiz.",
    englishKeywords: [
      "Lagoon catamaran audio upgrade Bodrum",
      "Lagoon B&G electronics service Gocek Turunc",
      "Lagoon Starlink Victron installation Turkey",
    ],
    matchingProductBrands: ["B&G", "JL Audio", "Rockford Fosgate", "Fusion", "Victron Energy", "Starlink", "Ajax", "Axis"],
    faqs: [
      {
        q: "Lagoon katamaranımızda baş oturma alanı, flybridge ve kokpitte farklı ses seviyesi ayarlayabilir miyiz?",
        a: "Evet. JL Audio MVi DSP veya Rockford Fosgate PMX-8BB çok bölgeli mimariyle her güverte alanının ses seviyesini telefondan veya B&G ekranından ayrı yönetebilirsiniz.",
      },
    ],
  },
  {
    slug: "jeanneau",
    name: "Jeanneau",
    shortName: "Jeanneau",
    segment: "Yelkenli",
    origin: "Fransa (Groupe Beneteau)",
    popularModels: ["Sun Odyssey 410 / 440 / 490", "Jeanneau Yachts 55 / 60 / 65", "Merry Fisher 895 / 1095 / 1295", "Cap Camarat 10.5 / 12.5 WA", "DB/43"],
    primaryMarinas: ["milta-bodrum-marina", "turunc-marina-marmaris", "d-marin-turgutreis", "d-marin-gocek", "port-iasos-gulluk"],
    oemAudioSystems: [
      "Fusion RA70N / Apollo RA210 / RA670 marine stereo",
      "Kokpit & salon OEM Fusion hoparlörler",
    ],
    oemNavAndAutomation: [
      "Raymarine Axiom / B&G (Sun Odyssey & Yachts) veya Garmin (Merry Fisher / Cap Camarat)",
      "Otopilot, rüzgar sensörü ve AIS/VHF paketleri",
    ],
    recommendedUpgrades: [
      "Cap Camarat & Merry Fisher için yüksek sesli Rockford Fosgate Element Ready / JL Audio M6 güverte paketi",
      "Sun Odyssey & Jeanneau Yachts için B&G / Raymarine Axiom radar, otopilot ve Starlink Maritime",
      "Ajax 4G tekne alarmı, sintine sensörü ve Axis güvenlik kamerası",
    ],
    commonAegeanIssues: [
      "Açık günlük teknelerde (Cap Camarat / Merry Fisher) güneş ve su sıçramasıyla bozulan OEM hoparlörler",
      "Yelkenli serilerde sezon ortası otopilot ve rüzgar göstergesi kalibrasyon sorunları",
    ],
    summary:
      "Bodrum, Turunç, Turgutreis, Güllük ve Göcek'teki Jeanneau Sun Odyssey, Jeanneau Yachts, Merry Fisher ve Cap Camarat tekneleri için ses sistemi yükseltme, Raymarine/B&G servis, radar ve Ajax alarm kurulumu sunuyoruz.",
    captainNote:
      "Hem günlük sürat tekneleri (Cap Camarat/DB) hem açık deniz yelkenlileri (Sun Odyssey/JY) için hızlı stok ve yerinde montaj sağlıyoruz.",
    englishKeywords: [
      "Jeanneau electronics audio service Bodrum",
      "Jeanneau Sun Odyssey Raymarine B&G Turunc",
    ],
    matchingProductBrands: ["Raymarine", "B&G", "JL Audio", "Rockford Fosgate", "Fusion", "Ajax", "Starlink"],
    faqs: [
      {
        q: "Jeanneau Cap Camarat veya Merry Fisher tekneme subwoofer ve güçlü marine amfi sığar mı?",
        a: "Evet. Kompakt IPX6 marine amfiler (Rockford Fosgate M5 / JL Audio MVi) ve infinite-baffle marine subwoofer'larla yer kaybı olmadan yüksek kaliteli bas elde ediyoruz.",
      },
    ],
  },
  {
    slug: "prestige-yachts",
    name: "Prestige Yachts",
    shortName: "Prestige",
    segment: "Motoryat",
    origin: "Fransa (Groupe Beneteau)",
    popularModels: ["Prestige 460 / 520 / 590 / 690", "F4 / F5", "X60 / X70", "M48 / M8 Motor Catamaran"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-gocek", "d-marin-didim", "turunc-marina-marmaris"],
    oemAudioSystems: [
      "Bowers & Wilkins (salon) + Fusion Apollo / JL Audio (flybridge & baş güverte)",
      "Çok bölgeli Bluetooth / AirPlay 2 eğlence sistemi",
    ],
    oemNavAndAutomation: [
      "Raymarine Axiom 2 Pro / XL cam köprüüstü ve ClearCruise AR",
      "Ship Control (Seanapps) dijital şalt ve iklimlendirme izleme",
    ],
    recommendedUpgrades: [
      "Flybridge ve baş güneşlenme alanı için JL Audio M6 veya Rockford Fosgate yüksek netlikli ses + subwoofer",
      "Salon ve kabinler için Control4 otomasyon, gizli TV ve Marantz/DALI akustik",
      "FLIR M232/M364C gece görüş, Axis IP kamera ve Starlink Maritime + Peplink 5G",
    ],
    commonAegeanIssues: [
      "Ship Control / Raymarine yazılım güncellemelerinde ekran senkronizasyon hataları",
      "Flybridge açık ses bölgesinde standart hoparlörlerin güneş altında performans kaybı",
    ],
    summary:
      "Prestige F, X ve M-Line motor katamaranlar için Raymarine Axiom köprüüstü, JL Audio/Marantz ses yükseltmesi, Control4 otomasyon, FLIR termal kamera ve Starlink deniz interneti çözümleri sunuyoruz.",
    captainNote:
      "Prestige'in Raymarine Axiom + Ship Control omurgasına tam uyumlu ek kamera, FLIR ve çok bölgeli ses entegrasyonu gerçekleştiriyoruz.",
    englishKeywords: [
      "Prestige Yachts Raymarine audio Bodrum",
      "Prestige 520 590 690 electronics service Yalikavak",
    ],
    matchingProductBrands: ["Raymarine", "JL Audio", "Control4", "Marantz", "FLIR", "Axis", "Starlink"],
    faqs: [
      {
        q: "Prestige teknemizdeki Raymarine Axiom ekranına FLIR gece görüş ve makine dairesi kamerası bağlanır mı?",
        a: "Evet. FLIR M232/M364C ve Axis/Raymarine IP kameraları doğrudan mevcut Axiom köprüüstü ekranlarınıza entegre ediyoruz.",
      },
    ],
  },
  {
    slug: "bavaria-yachts",
    name: "Bavaria Yachts",
    shortName: "Bavaria",
    segment: "Yelkenli",
    origin: "Almanya",
    popularModels: ["Cruiser 37 / 41 / 46 / 51", "C42 / C46 / C50 / C57", "S36 / S45", "SR36 / SR41", "R40 / Virtess"],
    primaryMarinas: ["turunc-marina-marmaris", "milta-bodrum-marina", "netsel-marmaris-marina", "d-marin-gocek", "d-marin-turgutreis", "ece-saray-fethiye-marina"],
    oemAudioSystems: [
      "Fusion MS-RA70N / Apollo serisi kokpit ve salon ses sistemi",
      "Standart 2 bölgeli OEM marine hoparlörler",
    ],
    oemNavAndAutomation: [
      "B&G Zeus³S / Vulcan / Triton² (yelkenliler) ve Simrad NSS (motoryatlar)",
      "B&G / Simrad otopilot ve NMEA 2000 ağ omurgası",
    ],
    recommendedUpgrades: [
      "B&G Zeus³S & Simrad NSS evo3S köprüüstü yenileme, HALO radar ve kablosuz WS320 rüzgar sensörü",
      "Kokpit & salon için JL Audio M3/M6 veya Rockford Fosgate M1/M2 ses + marine amfi",
      "Ajax 4G akıllı tekne alarmı, sintine sensörü ve Victron enerji/akü izleme",
    ],
    commonAegeanIssues: [
      "Eski Garmin/B&G ekranların güneş altında kararması ve dokunmatik hassasiyet kaybı",
      "Charter ve özel Bavaria filolarında kokpit hoparlör ve otopilot arızaları",
    ],
    summary:
      "Turunç Marina, Marmaris, Bodrum ve Göcek'te en yaygın Alman yelkenli ve motoryat markası Bavaria Yachts için B&G/Simrad yetkili ekipman, otopilot, marine ses yükseltmesi ve Ajax alarm çözümleri sunuyoruz.",
    captainNote:
      "Bavaria'nın fabrika çıkışı B&G ve Simrad mimarisinde doğrudan stoktan parça ve 24 saat içinde Ege geneli mobil servis sağlıyoruz.",
    englishKeywords: [
      "Bavaria Yachts B&G Simrad service Turunc Marmaris",
      "Bavaria audio electronics repair Bodrum Gocek",
    ],
    matchingProductBrands: ["B&G", "Simrad", "JL Audio", "Rockford Fosgate", "Fusion", "Ajax", "Victron Energy"],
    faqs: [
      {
        q: "Bavaria Cruiser teknemizdeki eski chartplotter'ı yeni B&G Zeus³S ile değiştirebilir miyiz?",
        a: "Evet. Mevcut dümen konsoluna özel siyah marin pleksi adaptör panel hazırlayarak yeni B&G Zeus³S ve otopilotu tertemiz şekilde entegre ediyoruz.",
      },
    ],
  },
  {
    slug: "hanse-yachts",
    name: "Hanse Yachts",
    shortName: "Hanse",
    segment: "Yelkenli",
    origin: "Almanya (HanseYachts AG)",
    popularModels: ["Hanse 410 / 458 / 460 / 508 / 510 / 548 / 588 / 675"],
    primaryMarinas: ["milta-bodrum-marina", "turunc-marina-marmaris", "d-marin-gocek", "d-marin-turgutreis", "netsel-marmaris-marina"],
    oemAudioSystems: [
      "Fusion Apollo / MS-RA70 çok bölgeli ses sistemi",
      "Salon, kokpit ve büyük modellerde baş güverte hoparlörleri",
    ],
    oemNavAndAutomation: [
      "Fabrika ortağı B&G Zeus³S, Triton², H5000 ve NAC-3 otopilot",
      "MyHanse Safety Cloud & CZone dijital anahtarlama",
    ],
    recommendedUpgrades: [
      "B&G H5000 / Zeus³S performans yelken paketi, HALO20+ radar ve AIS",
      "JL Audio M6 / Rockford Fosgate marine amfi + subwoofer ile kokpit akustik yükseltmesi",
      "Starlink Maritime + Peplink 5G ve Ajax 4G güvenlik & sintine izleme",
    ],
    commonAegeanIssues: [
      "Çift dümen konsolundaki B&G ekranlar arası NMEA 2000 / Ethernet senkronizasyon hataları",
      "CZone dijital şalt modülü ve akü izleme uyarıları",
    ],
    summary:
      "Fabrika çıkışı B&G yelken elektroniği kullanan Hanse Yachts tekneleri için Bodrum, Turunç, Göcek ve Marmaris'te B&G yetkili servis, ses sistemi güçlendirme, Starlink ve Ajax güvenlik çözümleri sunuyoruz.",
    captainNote:
      "Hanse'nin B&G + CZone altyapısında uzman teknik ekibimizle hem performans yelken kalibrasyonu hem konfor odaklı AV yükseltmesi yapıyoruz.",
    englishKeywords: [
      "Hanse Yachts B&G service Bodrum Turunc",
      "Hanse electronics audio upgrade Turkey",
    ],
    matchingProductBrands: ["B&G", "JL Audio", "Rockford Fosgate", "Fusion", "Starlink", "Ajax", "Victron Energy"],
    faqs: [
      {
        q: "Hanse teknemizdeki B&G ekran ve rüzgar sensörü kalibrasyonunu yerinde yapıyor musunuz?",
        a: "Evet. Bodrum, Turunç, Göcek ve Marmaris'te tekne başında NMEA 2000 ağ testi ve sea-trial kalibrasyonu gerçekleştiriyoruz.",
      },
    ],
  },
  {
    slug: "absolute-yachts",
    name: "Absolute Yachts",
    shortName: "Absolute",
    segment: "Motoryat",
    origin: "İtalya",
    popularModels: ["Navetta 48 / 52 / 58 / 64 / 68 / 75", "Absolute 47 / 50 / 56 / 60 Fly", "48 Coupé"],
    primaryMarinas: ["yalikavak-marina", "milta-bodrum-marina", "d-marin-gocek", "d-marin-didim", "turunc-marina-marmaris"],
    oemAudioSystems: [
      "Fusion Apollo / JL Audio dış güverte ve salon ses paketleri",
      "Çok bölgeli AirPlay / Bluetooth medya sistemi",
    ],
    oemNavAndAutomation: [
      "Garmin / Raymarine cam köprüüstü ve IPS dijital entegrasyon",
      "EmpirBus dijital şalt ve iklimlendirme kontrolü",
    ],
    recommendedUpgrades: [
      "Navetta serisinin geniş kıç teras ve flybridge'i için JL Audio M6 / Yamaha MusicCast çok bölgeli ses",
      "Control4 ile aydınlatma, motorlu perde, TV ve ses tek ekran kontrolü",
      "FLIR gece görüş, Axis IP kamera ve Starlink Maritime internet",
    ],
    commonAegeanIssues: [
      "Geniş camlı Navetta salonlarında akustik yankı — DALI / Marantz DSP kalibrasyonu ile giderilir",
      "Kıç terasta yüksek nem kaynaklı hoparlör ve TV bağlantı korozyonu",
    ],
    summary:
      "Absolute Navetta ve Fly serisi İtalyan motoryatlar için çok bölgeli JL Audio/Yamaha/DALI ses sistemleri, Control4 otomasyon, FLIR/Axis güvenlik ve Starlink internet kurulumları sunuyoruz.",
    captainNote:
      "Absolute Navetta'nın açık teras ve panoramik salon yapısına uygun DSP akustik ayarlı ses ve otomasyon çözümleri üretiyoruz.",
    englishKeywords: [
      "Absolute Navetta audio automation Bodrum",
      "Absolute Yachts electronics service Yalikavak",
    ],
    matchingProductBrands: ["JL Audio", "Yamaha", "DALI", "Control4", "FLIR", "Axis", "Starlink"],
    faqs: [
      {
        q: "Absolute Navetta teknemize motorlu perde ve klima kontrolünü Control4 ile ekleyebilir miyiz?",
        a: "Evet. Mevcut elektrik/perde motorlarını Control4 CORE-5 ile birleştirerek tüm kabinlerden ve cep telefonundan kontrol edilebilir hale getiriyoruz.",
      },
    ],
  },
  {
    slug: "feadship-superyat",
    name: "Feadship & 40m–100m+ Megayatlar",
    shortName: "Feadship & Megayat",
    segment: "Süperyat",
    origin: "Hollanda / Kuzey Avrupa",
    popularModels: ["40m–100m+ Custom Megayatlar", "M/Y JOY (70m Feadship Referansımız)", "Lürssen / Benetti / Amels / Heesen"],
    primaryMarinas: ["yalikavak-marina", "d-marin-gocek", "d-marin-didim", "aganlar-yachts-bodrum", "netsel-marmaris-marina"],
    oemAudioSystems: [
      "Crestron / Control4 / Sonance / JL Audio / Bowers & Wilkins çok güverteli megayat AV",
      "Merkezi 19\" AV rack, Dante / DM NVX ses-görüntü dağıtımı",
    ],
    oemNavAndAutomation: [
      "Entegre süperyat köprüüstü, Kongsberg / Raytheon / Simrad & Hatteland monitörler",
      "Axis 316L CCTV, FLIR termal gece görüş ve çoklu Starlink + VSAT + Peplink 5G",
    ],
    recommendedUpgrades: [
      "70m Feadship M/Y JOY referansımızdaki gibi üst düzey ses sistemi ve otomasyon mühendisliği",
      "Crestron CP4N / Control4 CORE-5 yazılım, dokunmatik panel ve çok bölgeli ses revizyonu",
      "Axis 316L paslanmaz güvenlik kamerası ağı, yangın/alarm entegrasyonu ve yedekli Starlink/Peplink",
    ],
    commonAegeanIssues: [
      "Yalıkavak ve Göcek charter sezonunda acil ETO / AV mühendisi ve orijinal yedek parça ihtiyacı",
      "Misafir değişimi (turnaround) günlerinde saatler içinde çözülmesi gereken ses, TV veya Wi-Fi arızaları",
    ],
    summary:
      "70 metrelik Feadship megayat M/Y JOY'un ses ve otomasyon projelerini gerçekleştiren Marinsis × BilCELL, Yalıkavak Marina ve Ege'ye uğrayan 40m–100m+ megayatların ETO, başmühendis ve konsiyerj acenteleri için 7/24 teknik çözüm ortağıdır.",
    captainNote:
      "Megayat kaptanları, ETO'lar ve yat acenteleri için gizlilik (NDA) uyumlu, beyaz eldiven saha mühendisliği ve Yalıkavak Marina'da 2–4 saat içinde müdahale sağlıyoruz.",
    englishKeywords: [
      "Feadship audio automation support Yalikavak Marina",
      "Superyacht ETO AV engineer Bodrum Turkey",
      "Megayacht Crestron Control4 repair Aegean",
    ],
    matchingProductBrands: ["Crestron", "Control4", "JL Audio", "Rockford Fosgate", "Marantz", "DALI", "Axis", "FLIR", "Starlink", "Peplink"],
    relatedProjectSlug: "my-joy-70m-feadship-superyat",
    faqs: [
      {
        q: "70m+ megayatlar için Yalıkavak Marina'da acil AV/otomasyon mühendisi desteği sağlıyor musunuz?",
        a: "Evet. 70m Feadship M/Y JOY başta olmak üzere birçok megayat referansımızla Yalıkavak Marina'da charter turnaround günlerinde bile hızlı saha desteği veriyoruz.",
      },
    ],
  },
  {
    slug: "bodrum-gulet-custom",
    name: "Bodrum Gulet & Custom Yatlar (Ağanlar / Notika / Leopard)",
    shortName: "Bodrum Gulet & Custom",
    segment: "Gulet & Custom",
    origin: "Türkiye / Bodrum & Özel İnşa",
    popularModels: ["Almasarrah 44m (Ağanlar Yachts)", "S/Y Ashleyrose 110 (33m Notika)", "M/Y Primero (34m Leopard)", "Dağlarca Gulet", "20m–55m Custom Gulet & Trawler"],
    primaryMarinas: ["aganlar-yachts-bodrum", "milta-bodrum-marina", "yalikavak-marina", "d-marin-turgutreis", "turunc-marina-marmaris", "ece-saray-fethiye-marina"],
    oemAudioSystems: [
      "Özel projeli Rockford Fosgate M2, JL Audio M6, Marantz, Denon, Yamaha & DALI akustik",
      "Gizli Ayna TV, motorlu TV asansörü ve kabin bazlı multimedya dağıtımı",
    ],
    oemNavAndAutomation: [
      "Simrad / B&G / Raymarine Axiom sıfırdan köprüüstü tasarımı",
      "Control4 / Crestron ile perde, panjur, aydınlatma, klima, ses ve güvenlik tek sistemde",
    ],
    recommendedUpgrades: [
      "Almasarrah 44m, M/Y Primero 34m, S/Y Ashleyrose 110 ve Dağlarca Gulet seviyesinde anahtar teslim refit",
      "Makine dairesi & kabin yangın algılama, Ajax alarm, Axis/FLIR kamera ve komple marin kablolama",
      "Starlink Maritime + Peplink 5G + tüm kabinlerde kesintisiz Wi-Fi 6 ve uydu TV",
    ],
    commonAegeanIssues: [
      "Klasik gulet ve refit yatlarda dağınık kablolama, parazitli ses hatları ve standart dışı güvenlik sistemleri",
      "Tersane refit takvimine yetişecek tek elden (ses + otomasyon + kamera + yangın + seyir) mühendislik ihtiyacı",
    ],
    summary:
      "Ağanlar Yachts'ta 44m Almasarrah kraliyet yatı, 34m M/Y Primero, 33m S/Y Ashleyrose 110 ve Dağlarca Gulet projelerini anahtar teslim tamamlayan Marinsis × BilCELL, Bodrum ve Ege tersanelerinin bir numaralı elektronik refit partneridir.",
    captainNote:
      "Yeni inşa veya kışlama refit süreçlerinde tek elden ses, otomasyon, kamera, alarm, yangın, data, TV ve seyir elektroniğini şemalı ve garantili teslim ediyoruz.",
    englishKeywords: [
      "Bodrum gulet electronics refit",
      "Aganlar Yachts marine audio automation",
      "Custom yacht refit Control4 Rockford Fosgate Turkey",
    ],
    matchingProductBrands: ["Rockford Fosgate", "JL Audio", "Control4", "Crestron", "Simrad", "B&G", "Axis", "Ajax", "FLIR", "Yamaha", "Marantz", "DALI"],
    relatedProjectSlug: "almasarrah-44m-aganlar-yachts-bodrum",
    faqs: [
      {
        q: "Bodrum İçmeler / Ağanlar tersanesindeki refit projemizde tüm zayıf akım ve deniz elektroniğini tek elden alabilir miyiz?",
        a: "Evet. Marinsis × BilCELL güç birliği ile ses, TV, Control4/Crestron otomasyon, perde/panjur, Axis kamera, Ajax alarm, yangın algılama, Wi-Fi/Starlink ve Simrad/B&G köprüüstünü tek proje yönetiminde teslim ediyoruz.",
      },
    ],
  },
];

export function getYachtBrandBySlug(slug: string): YachtBrandProfile | undefined {
  return YACHT_BRANDS.find((b) => b.slug === slug);
}
