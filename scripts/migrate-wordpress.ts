import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "../src/db/schema";
import { seedExpandedCatalog } from "./seed-expanded-catalog";

const WP_UPLOADS_DIR = "c:\\wamp64\\www\\marinsis\\wp-content\\uploads";
const DEST_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads", "marinsis");
const EXPORT_JSON = path.join(process.cwd(), "scripts", "wp-export.json");

const url = process.env.TURSO_DATABASE_URL || "file:./local.db";
const authToken = process.env.TURSO_AUTH_TOKEN || undefined;

const client = createClient({ url, authToken });
const db = drizzle(client, { schema });

function copyAsset(relPath: string): string {
  if (!relPath) return "";
  const cleanRel = relPath.replace(/^\/+/, "").replace(/\\/g, "/");
  const src = path.join(WP_UPLOADS_DIR, cleanRel);
  const dest = path.join(DEST_UPLOADS_DIR, cleanRel);
  if (!fs.existsSync(src)) {
    return "";
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (!fs.existsSync(dest)) {
    fs.copyFileSync(src, dest);
  }
  return `/uploads/marinsis/${cleanRel}`;
}

async function initTables() {
  const statements = [
    `CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY NOT NULL,
      value_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      username TEXT NOT NULL UNIQUE,
      phone TEXT DEFAULT '',
      company TEXT DEFAULT '',
      vessel_name TEXT DEFAULT '',
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'member',
      loyalty_points INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      wp_id INTEGER,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      sku TEXT DEFAULT '',
      brand TEXT NOT NULL DEFAULT 'Marinsis',
      primary_category TEXT NOT NULL DEFAULT 'Seyir Sistemleri',
      categories_json TEXT NOT NULL DEFAULT '[]',
      short_description TEXT DEFAULT '',
      description_html TEXT DEFAULT '',
      specs_json TEXT NOT NULL DEFAULT '[]',
      cover_image TEXT DEFAULT '',
      gallery_json TEXT NOT NULL DEFAULT '[]',
      price REAL,
      currency TEXT NOT NULL DEFAULT 'EUR',
      status TEXT NOT NULL DEFAULT 'active',
      featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      wp_id INTEGER,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      parent_slug TEXT DEFAULT '',
      pillar_title TEXT NOT NULL DEFAULT 'Hizmetlerimiz',
      short_description TEXT DEFAULT '',
      content_html TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      icon_name TEXT DEFAULT 'Compass',
      features_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      wp_id INTEGER,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      client_name TEXT DEFAULT '',
      vessel_type TEXT DEFAULT 'Motoryat',
      vessel_name TEXT DEFAULT '',
      project_date TEXT DEFAULT '',
      location TEXT DEFAULT 'Bodrum / Muğla',
      summary TEXT DEFAULT '',
      content_html TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      gallery_json TEXT NOT NULL DEFAULT '[]',
      systems_json TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'active',
      featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS gallery_albums (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL DEFAULT 'Denizcilik',
      description TEXT DEFAULT '',
      cover_image TEXT DEFAULT '',
      photos_json TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS partner_brands (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      logo_url TEXT NOT NULL,
      category TEXT DEFAULT 'Marine Electronics',
      sort_order INTEGER NOT NULL DEFAULT 0
    )`,
    `CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      quote_no TEXT NOT NULL UNIQUE,
      user_id INTEGER,
      vessel_type TEXT NOT NULL,
      vessel_length TEXT DEFAULT '',
      marina_location TEXT DEFAULT '',
      systems_json TEXT NOT NULL DEFAULT '[]',
      preferred_brands_json TEXT NOT NULL DEFAULT '[]',
      cart_items_json TEXT NOT NULL DEFAULT '[]',
      timeline TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      company TEXT DEFAULT '',
      kvkk_accepted INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'new',
      admin_offer_note TEXT DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    )`,
    `CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      subject TEXT DEFAULT 'Genel Bilgi',
      message TEXT NOT NULL,
      kvkk_accepted INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'unread',
      created_at TEXT NOT NULL
    )`,
  ];

  for (const sql of statements) {
    await client.execute(sql);
  }
}

async function main() {
  console.log("Initializing database tables...");
  await initTables();

  const raw = JSON.parse(fs.readFileSync(EXPORT_JSON, "utf-8"));
  const now = new Date().toISOString();

  // Copy extra assets first
  for (const asset of raw.extraAssets || []) {
    copyAsset(asset);
  }

  // 1. Seed default admin & sample member
  const adminHash = await bcrypt.hash("Marinsis2026!", 10);
  const memberHash = await bcrypt.hash("Marinsis2026!", 10);

  await db
    .insert(schema.users)
    .values([
      {
        name: "Marinsis Yönetici",
        email: "admin@marinsis.com",
        username: "admin",
        phone: "+90 252 316 16 06",
        company: "Marinsis / BilCELL",
        vesselName: "",
        passwordHash: adminHash,
        role: "admin",
        loyaltyPoints: 0,
        createdAt: now,
      },
      {
        name: "Kaptan Deniz Yılmaz",
        email: "kaptan@marinsis.com",
        username: "kaptan",
        phone: "+90 532 000 00 00",
        company: "Bodrum Yachting",
        vesselName: "M/Y Aegean Star (24m)",
        passwordHash: memberHash,
        role: "member",
        loyaltyPoints: 1250,
        createdAt: now,
      },
    ])
    .onConflictDoNothing();

  // 2. Seed Site Settings
  const defaultSettings = {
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
        id: "slide-seyir",
        badge: "SEYİR & KÖPRÜÜSTÜ SİSTEMLERİ",
        title: "Denizi Daha Da Çok Sevdirecek Akıllı Elektronik Çözümler",
        subtitle:
          "Simrad, B&G ve Lowrance yetkili çözümleriyle motoryat, yelkenli ve superbotlar için kusursuz radar, chartplotter ve otopilot entegrasyonu.",
        image: "/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg",
        shortLabel: "Seyir Sistemleri",
        tag: "Simrad & B&G",
        ctaLabel: "Özel Teklif Al",
        ctaHref: "/teklif-al",
        secondaryLabel: "Ürün Kataloğu",
        secondaryHref: "/urunler",
        fxMode: "ocean",
      },
      {
        id: "slide-yelken",
        badge: "YELKEN & B&G ZEUS³S",
        title: "Rüzgarla Uyumlu Profesyonel Yelken Navigasyonu",
        subtitle:
          "B&G H5000, Zeus³S ve Nemesis ekranlarıyla yarış ve seyir performansınızı her koşulda milimetrik takip edin.",
        image: "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp",
        shortLabel: "Yelken & B&G",
        tag: "Zeus³S & H5000",
        ctaLabel: "B&G Ürünlerini İncele",
        ctaHref: "/urunler?brand=B%26G",
        secondaryLabel: "Seyir Hizmetleri",
        secondaryHref: "/hizmetlerimiz/seyir-sistemleri",
        fxMode: "radar",
      },
      {
        id: "slide-otomasyon",
        badge: "YAT OTOMASYONU & MULTİMEDYA",
        title: "Tek Dokunuşla Aydınlatma, İklimlendirme ve Ses Kontrolü",
        subtitle:
          "Control4, Crestron, JL Audio ve gizli Ayna TV sistemleriyle teknenizde üst sınıf yaşam konforu.",
        image: "/uploads/marinsis/2021/12/control4-marinsis-bodrum-1.jpeg",
        shortLabel: "Otomasyon",
        tag: "Control4 & JL Audio",
        ctaLabel: "Otomasyon Çözümleri",
        ctaHref: "/hizmetlerimiz/otomasyon-sistemleri",
        secondaryLabel: "Teklif Planla",
        secondaryHref: "/teklif-al",
        fxMode: "horizon",
      },
      {
        id: "slide-balikcilik",
        badge: "BALIKÇILIK & SONAR TEKNOLOJİLERİ",
        title: "Derin Sularda Kristal Netliğinde 3D Sonar Görüntüleme",
        subtitle:
          "Lowrance Active Imaging ve Simrad StructureScan 3D transducer sistemleriyle su altını gerçek zamanlı keşfedin.",
        image: "/uploads/marinsis/2021/12/balik-bulucu-marinsis-scaled.jpg",
        shortLabel: "Balıkçılık & Sonar",
        tag: "3D Active Imaging",
        ctaLabel: "Balıkçılık Sistemleri",
        ctaHref: "/hizmetlerimiz/balikcilik-sistemleri",
        secondaryLabel: "Tüm Ürünler",
        secondaryHref: "/urunler",
        fxMode: "ocean",
      },
      {
        id: "slide-bodrum",
        badge: "25+ YILLIK BODRUM DENEYİMİ",
        title: "Bodrum'dan Tüm Türkiye Marinalarına 7/24 Teknik Servis",
        subtitle:
          "2000 yılından bu yana 350+ aktif müşteri ve 215+ tamamlanan yat projesiyle satış sonrası mühendislik desteği.",
        image: "/uploads/marinsis/2021/10/marinsis-bodrum-cup-01.png",
        shortLabel: "Bodrum & Servis",
        tag: "215+ Proje",
        ctaLabel: "Projelerimizi Gör",
        ctaHref: "/projelerimiz",
        secondaryLabel: "İletişime Geç",
        secondaryHref: "/iletisim",
        fxMode: "ocean",
      },
    ],
    testimonials: [
      {
        author: "Kaptan Murat K.",
        role: "32m Motoryat — Bodrum Yalıkavak Marina",
        text: "Simrad NSO evo3S ve HALO radar yenileme sürecimiz planlanan tarihten önce, tek bir kablo dahi görünmeden teslim edildi.",
      },
      {
        author: "Selim A.",
        role: "48ft Yelkenli Sahibi — Göcek",
        text: "B&G H5000 ve rüzgar sensörü kalibrasyonu sonrası gece seyirlerimizde otopilot hassasiyeti olağanüstü seviyeye ulaştı.",
      },
      {
        author: "Çağdaş İnşaat Denizcilik",
        role: "Dağlarca Gulet Projesi — Bodrum",
        text: "Gizli TV, JL Audio ses altyapısı, kamera ve yangın güvenlik sistemlerinde Marinsis mühendislik ekibiyle kusursuz çalıştık.",
      },
    ],
    kvkkHtml: `<h2>6698 Sayılı Kişisel Verilerin Korunması Kanunu (KVKK) Aydınlatma Metni</h2>
<p><strong>Marinsis / BilCELL</strong> ("Şirket") olarak, Eskiçeşme Mah. Turgutreis Cad. No:239/F1 Bodrum / Muğla adresinde yürüttüğümüz deniz elektroniği satış, projelendirme ve satış sonrası teknik destek faaliyetleri kapsamında kişisel verilerinizin güvenliğine en üst düzeyde özen göstermekteyiz.</p>
<h3>1. İşlenen Kişisel Veriler ve Amaçları</h3>
<p>Web sitemiz üzerinden ilettiğiniz teklif talepleri, iletişim formları ve üyelik işlemleri sırasında paylaşılan ad-soyad, telefon, e-posta, firma/tekne bilgisi ve proje notları; tarafınıza özel teknik teklif hazırlanması, satış sonrası servis koordinasyonu ve yasal yükümlülüklerin yerine getirilmesi amaçlarıyla işlenmektedir.</p>
<h3>2. Verilerin Aktarımı ve Saklama Süresi</h3>
<p>Kişisel verileriniz yalnızca yasal zorunluluklar ve teknik servis/tedarik süreçlerinin gerektirdiği ölçüde yetkili mercilerle paylaşılabilir; ilgili mevzuatta öngörülen süre boyunca güvenli bulut altyapımızda muhafaza edilir.</p>
<h3>3. KVKK Kapsamındaki Haklarınız</h3>
<p>6698 sayılı Kanun'un 11. maddesi uyarınca verilerinize ilişkin bilgi talep etme, düzeltme veya silme başvurularınızı <strong>info@marinsis.com</strong> adresine iletebilirsiniz.</p>`,
    cookiePolicyHtml: `<h2>Çerez (Cookie) Politikası</h2>
<p>Marinsis web sitesi, kullanıcı deneyiminizi iyileştirmek, teklif sepeti tercihlerinizi hatırlamak ve oturum güvenliğini sağlamak amacıyla zorunlu ve tercihe bağlı çerezler kullanmaktadır.</p>
<h3>Kullanılan Çerez Türleri</h3>
<ul>
<li><strong>Zorunlu Çerezler:</strong> Oturum yönetimi, güvenlik doğrulaması ve Teklif Sepeti verilerinin korunması için gereklidir.</li>
<li><strong>Analitik Çerezler:</strong> Sayfa performansı ve ürün ilgisini anonim olarak ölçmemize yardımcı olur (onayınıza bağlıdır).</li>
<li><strong>Pazarlama Çerezleri:</strong> İlgi alanlarınıza uygun deniz elektroniği kampanyalarını sunmak için yalnızca açık rızanızla aktif edilir.</li>
</ul>
<p>Footer alanında yer alan <strong>"Çerez Tercihleri"</strong> bağlantısından onayınızı dilediğiniz zaman güncelleyebilirsiniz.</p>`,
  };

  await db
    .insert(schema.siteSettings)
    .values({
      key: "global",
      valueJson: JSON.stringify(defaultSettings),
      updatedAt: now,
    })
    .onConflictDoNothing();

  // 3. Migrate 77 Products
  let prodCount = 0;
  for (let i = 0; i < (raw.products || []).length; i++) {
    const p = raw.products[i];
    const coverImage = copyAsset(p.coverFile) || "/uploads/marinsis/2021/11/simradnssevo3s.webp";
    const gallery = (p.galleryFiles || [])
      .map((f: string) => copyAsset(f))
      .filter(Boolean);
    if (gallery.length === 0 && coverImage) gallery.push(coverImage);

    const featured = i < 12 ? 1 : 0;

    await db
      .insert(schema.products)
      .values({
        wpId: p.wpId,
        title: p.title,
        slug: p.slug,
        sku: p.sku || "",
        brand: p.brand || "Marinsis",
        primaryCategory: p.primaryCategory || "Seyir Sistemleri",
        categoriesJson: JSON.stringify(p.categories || []),
        shortDescription: p.shortDescription || "",
        descriptionHtml: p.descriptionHtml || "",
        specsJson: JSON.stringify([
          { label: "Marka", value: p.brand || "Marinsis" },
          ...(p.sku ? [{ label: "Stok Kodu (SKU)", value: p.sku }] : []),
          { label: "Kategori", value: p.primaryCategory || "Seyir Sistemleri" },
          { label: "Garanti & Destek", value: "Marinsis Bodrum Yetkili Servis" },
        ]),
        coverImage,
        galleryJson: JSON.stringify(gallery),
        price: null,
        currency: "EUR",
        status: "active",
        featured,
        sortOrder: i + 1,
        createdAt: p.createdAt || now,
        updatedAt: now,
      })
      .onConflictDoNothing();
    prodCount++;
  }

  // 4. Migrate 15/16 Real Service Pages
  let srvCount = 0;
  for (const s of raw.services || []) {
    const coverImage = copyAsset(s.coverFile) || "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp";
    await db
      .insert(schema.services)
      .values({
        wpId: s.wpId,
        title: s.title,
        slug: s.slug,
        parentSlug: s.parentSlug || "",
        pillarTitle: s.pillarTitle,
        shortDescription:
          s.shortDescription ||
          `${s.title} kapsamında tekne ve yatlar için projelendirme, montaj ve satış sonrası teknik destek.`,
        contentHtml:
          s.contentHtml ||
          `<p>Marinsis mühendislik ekibi tarafından ${s.title} alanında anahtar teslim projelendirme, montaj ve devreye alma hizmetleri sunulmaktadır.</p>`,
        coverImage,
        iconName: s.iconName || "Compass",
        featuresJson: JSON.stringify([
          "Yerinde Tekne Keşfi & Projelendirme",
          "Orijinal Marka Garantili Ekipman",
          "NMEA 2000 & Köprüüstü Entegrasyonu",
          "7/24 Bodrum & Ege Teknik Servis",
        ]),
        sortOrder: s.sortOrder || 0,
        status: "active",
        createdAt: s.createdAt || now,
      })
      .onConflictDoNothing();
    srvCount++;
  }

  // 5. Migrate Real Portfolio Projects (6 Flagship References)
  await db
    .insert(schema.projects)
    .values([
      {
        wpId: null,
        title: "M/Y JOY (70m Feadship Megayat)",
        slug: "my-joy-70m-feadship-superyat",
        clientName: "Feadship / Burgess Charter Megayat",
        vesselType: "70m Megayat / Superyat",
        vesselName: "M/Y JOY",
        projectDate: "Feadship 2016 · Ses & Otomasyon",
        location: "Bodrum / Akdeniz",
        summary:
          "Hollanda'nın efsanevi tersanesi Feadship tarafından inşa edilen 70 metrelik, 5 güverteli ödüllü megayat M/Y JOY'un profesyonel marine ses sistemleri ve akıllı yat otomasyon altyapısı Marinsis mühendislik ekibi tarafından başarıyla hayata geçirilmiştir.",
        contentHtml: `<p>Hollanda&apos;nın dünyaca ünlü tersanesi <strong>Feadship (Royal Van Lent)</strong> tarafından inşa edilen, Bannenberg &amp; Rowell dış tasarım ve Studio Indigo iç tasarıma sahip <strong>70 metrelik 5 güverteli megayat M/Y JOY</strong>, uluslararası süperyat dünyasının en prestijli referanslarından biridir.</p>
<h3>Marinsis Mühendislik Kapsamı</h3>
<ul>
<li><strong>Marine Ses Sistemleri:</strong> 5 güverte, beach club, salon ve açık yaşam alanlarında üst düzey akustik dengeli marine ses altyapısı.</li>
<li><strong>Yat Otomasyon Sistemleri:</strong> Tekne içi akıllı kontrol, multimedya ve yaşam alanı otomasyon entegrasyonu.</li>
</ul>
<p><strong>Uluslararası Superyat Kaydı:</strong> <a href="https://www.burgessyachts.com/en/charter-a-yacht/yachts-for-charter/joy-00007704" target="_blank" rel="noopener noreferrer">Burgess Yachts — M/Y JOY (70m Feadship)</a></p>`,
        coverImage: "/uploads/marinsis/projects/joy-70m-feadship.jpg",
        galleryJson: JSON.stringify(["/uploads/marinsis/projects/joy-70m-feadship.jpg"]),
        systemsJson: JSON.stringify([
          "Ses Sistemleri",
          "Otomasyon Sistemleri",
          "Yat Multimedya",
          "Akıllı Kontrol Altyapısı",
        ]),
        status: "active",
        featured: 1,
        createdAt: now,
      },
      {
        wpId: null,
        title: "M/Y Aresya (Azimut 100 Grande Large) — Didim D-Marin",
        slug: "my-aresya-azimut-100-grande-large",
        clientName: "Didim D-Marin · Özel Superyat Projesi",
        vesselType: "30.5m Azimut 100 Grande",
        vesselName: "M/Y Aresya",
        projectDate: "Mayıs 2024 · Didim D-Marin",
        location: "D-Marin Didim / Ege",
        summary:
          "Didim D-Marin'de konuşlu M/Y Aresya (Azimut 100 Grande Large) teknesinde JL Audio & Denon marine ses sistemleri, Control4 yat otomasyonu, televizyon/multimedya ve yüksek hızlı kablosuz internet altyapısı Marinsis tarafından anahtar teslim uygulanmıştır.",
        contentHtml: `<p>Didim <strong>D-Marin</strong>&apos;de konuşlu <strong>M/Y Aresya (Azimut 100 Grande Large)</strong> motoryatını en güncel Marinsis deniz teknolojileriyle donattık.</p>
<h3>Marinsis Mühendislik Kapsamı</h3>
<ul>
<li><strong>JL Audio &amp; Denon Ses Sistemleri:</strong> Güverte ve iç mekanlarda marine sertifikalı kristal netliğinde çok bölgeli ses performansı.</li>
<li><strong>Control4 Yat Otomasyonu:</strong> Teknenin her köşesinde aydınlatma, multimedya ve konfor sistemlerinin tek dokunuşla senkronize kontrolü.</li>
<li><strong>Televizyon Sistemleri:</strong> Salon ve kabinlerde entegre yat TV ve uydu/multimedya dağıtımı.</li>
<li><strong>Kablosuz İnternet &amp; Data:</strong> Denizde yüksek hızlı, kesintisiz marine Wi-Fi ve ağ altyapısı.</li>
</ul>
<p><strong>Proje Videosu (Instagram Reel):</strong> <a href="https://www.instagram.com/reel/C7WdEueKIYn/" target="_blank" rel="noopener noreferrer">Marinsis Instagram — M/Y Aresya Uygulama Videosu</a></p>`,
        coverImage: "/uploads/marinsis/projects/aresya-azimut-100.jpg",
        galleryJson: JSON.stringify(["/uploads/marinsis/projects/aresya-azimut-100.jpg"]),
        systemsJson: JSON.stringify([
          "JL Audio Ses Sistemleri",
          "Control4 Otomasyon",
          "Televizyon Sistemleri",
          "Kablosuz İnternet & Data",
        ]),
        status: "active",
        featured: 1,
        createdAt: now,
      },
      {
        wpId: null,
        title: "S/Y Ashleyrose 110 (33m Notika Teknik Superyat)",
        slug: "sy-ashleyrose-110-33m-superyat",
        clientName: "Notika Teknik 33m Yelkenli Superyat Refit",
        vesselType: "33m Yelkenli Superyat",
        vesselName: "S/Y Ashleyrose 110",
        projectDate: "Notika Teknik · 2022 Refit",
        location: "Bodrum / Muğla",
        summary:
          "33 metrelik lüks yelkenli superyat S/Y Ashleyrose 110'da Rockford Fosgate marine ses sistemleri, Control4 yat otomasyonu, güvenlik kameraları, kesintisiz data ağı ve televizyon sistemleri Marinsis mühendislik ekibi tarafından baştan sona entegre edilmiştir.",
        contentHtml: `<p>Notika Teknik tarafından inşa edilen ve kapsamlı 2022 refit sürecinden geçen <strong>33 metrelik lüks yelkenli superyat S/Y Ashleyrose 110</strong>&apos;un tüm ses, görüntü, data, kamera ve otomasyon altyapısı <strong>Marinsis</strong> tarafından yenilenmiştir.</p>
<h3>Marinsis Mühendislik Kapsamı</h3>
<ul>
<li><strong>Rockford Fosgate Marine Ses Sistemleri:</strong> Zorlu deniz koşullarına dayanıklı yüksek güçlü güverte ve salon ses sistemleri.</li>
<li><strong>Control4 Yat Otomasyonu:</strong> Kabin ve salonlarda entegre akıllı kontrol altyapısı.</li>
<li><strong>Kamera Sistemleri:</strong> Güverte ve teknik mahaller için marine IP güvenlik kameraları.</li>
<li><strong>Data &amp; Ağ Sistemleri:</strong> Tüm tekne genelinde yüksek hızlı marine data ve internet dağıtımı.</li>
<li><strong>Televizyon Sistemleri:</strong> Kabin ve salonlarda modern yat TV ve medya çözümleri.</li>
</ul>
<p><strong>Uluslararası Yat Kaydı:</strong> <a href="https://www.yachtcharterfleet.com/luxury-charter-yacht-24904/ashleyrose-110.htm" target="_blank" rel="noopener noreferrer">YachtCharterFleet — S/Y Ashleyrose 110</a></p>`,
        coverImage: "/uploads/marinsis/projects/ashleyrose-110-superyacht.jpg",
        galleryJson: JSON.stringify(["/uploads/marinsis/projects/ashleyrose-110-superyacht.jpg"]),
        systemsJson: JSON.stringify([
          "Rockford Fosgate Ses",
          "Control4 Otomasyon",
          "Kamera Sistemleri",
          "Data Sistemleri",
          "Televizyon Sistemleri",
        ]),
        status: "active",
        featured: 1,
        createdAt: now,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(schema.projects)
    .values({
      wpId: null,
      title: "M/Y Primero (34.11m Leopard Superyat)",
      slug: "my-primero-34m-leopard-superyat",
      clientName: "Özel Superyat Projesi (Leopard Yachts 34)",
      vesselType: "34.11m Motoryat / Superyat",
      vesselName: "Primero",
      projectDate: "Leopard Yachts 2012 · Elektronik & Otomasyon",
      location: "Bodrum / Muğla",
      summary:
        "Leopard Yachts tarafından inşa edilen 34.11 metrelik M/Y Primero superyatında kamera, alarm, yangın, perde otomasyonu, panjur otomasyonu, televizyon sistemleri, ses sistemleri ve kapsamlı marine elektronik entegrasyon çalışmaları Marinsis mühendislik ekibi tarafından anahtar teslim gerçekleştirildi.",
      contentHtml: `<p>İtalyan <strong>Leopard Yachts</strong> tarafından inşa edilen <strong>34.11 metre</strong> uzunluğundaki <strong>M/Y Primero</strong> superyatında kapsamlı zayıf akım, güvenlik, akıllı yaşam otomasyonu ve multimedya sistemleri <strong>Marinsis</strong> mühendislik ekibi tarafından anahtar teslim projelendirilip devreye alındı.</p>
<h3>Marinsis Mühendislik &amp; Uygulama Kapsamı</h3>
<ul>
<li><strong>Kamera Sistemleri:</strong> Güverte, çevre ve makine dairesi için yüksek çözünürlüklü marine IP kamera ve kesintisiz kayıt altyapısı.</li>
<li><strong>Alarm Sistemleri:</strong> Çok bölgeli akıllı tekne güvenlik ve izinsiz giriş algılama sistemleri.</li>
<li><strong>Yangın Sistemleri:</strong> Makine dairesi ve tüm yaşam alanları için marine standartlarında yangın algılama ve uyarı sistemi.</li>
<li><strong>Perde &amp; Panjur Otomasyonu:</strong> Salon ve kabinlerde motorlu perde ve panjur sistemlerinin akıllı senaryo kontrolüne entegrasyonu.</li>
<li><strong>Televizyon Sistemleri:</strong> Kabin ve salonlarda uydu/IPTV ve özel yat TV entegrasyonu.</li>
<li><strong>Ses Sistemleri:</strong> İç mekan ve dış güverte alanlarında yüksek kaliteli çok bölgeli marine ses dağıtımı.</li>
<li><strong>Elektronik Sistemler:</strong> Tekne genelinde zayıf akım, veri/kontrol altyapısı ve özel marine elektronik entegrasyon çözümleri.</li>
</ul>
<p><strong>Uluslararası Yat Kayıtları:</strong> <a href="https://www.boatinternational.com/yachts/the-superyacht-directory/primero--57575" target="_blank" rel="noopener noreferrer">BOAT International — Primero</a> · <a href="https://www.superyachttimes.com/yachts/primero/overview" target="_blank" rel="noopener noreferrer">SuperYacht Times — Primero</a></p>`,
      coverImage: "/uploads/marinsis/projects/primero-34m-superyacht.jpg",
      galleryJson: JSON.stringify(["/uploads/marinsis/projects/primero-34m-superyacht.jpg"]),
      systemsJson: JSON.stringify([
        "Kamera Sistemleri",
        "Alarm Sistemleri",
        "Yangın Sistemleri",
        "Perde Otomasyonu",
        "Panjur Otomasyonu",
        "Televizyon Sistemleri",
        "Ses Sistemleri",
        "Elektronik Sistemleri",
      ]),
      status: "active",
      featured: 1,
      createdAt: now,
    })
    .onConflictDoNothing();

  await db
    .insert(schema.projects)
    .values({
      wpId: null,
      title: "Almasarrah (44m Kraliyet Yatı) — Ağanlar Yachts Bodrum",
      slug: "almasarrah-44m-aganlar-yachts-bodrum",
      clientName: "Ağanlar Yachts Tersanesi (Ürdün Kralı II. Abdullah Yatı Refit)",
      vesselType: "44m Ahşap Superyat",
      vesselName: "Almasarrah",
      projectDate: "Mayıs 2018 (240 Günlük Refit)",
      location: "Ağanlar Yachts · Bodrum / Muğla",
      summary:
        "Umman Sultanı tarafından Ürdün Kralı II. Abdullah'a hediye edilen 44 metrelik, 100 milyon dolar değerindeki tamamen el yapımı Birmanya tiki ahşap yat Almasarrah'ın Ağanlar Yachts Bodrum tersanesindeki 240 günlük yenileme sürecinde tüm ses, alarm, kamera, yangın ve otomasyon sistemleri Marinsis mühendislik ekibi tarafından başarıyla projelendirilip devreye alındı.",
      contentHtml: `<p>Umman Sultanı Kâbus bin Said bin Teymur tarafından Ürdün Kralı II. Abdullah&apos;a hediye edilen, <strong>44 metre uzunluğunda</strong> ve yaklaşık <strong>100 milyon dolar</strong> değerindeki tamamen el yapımı Birmanya tiki ahşap kraliyet yatı <strong>Almasarrah</strong>, Bodrum&apos;daki <strong>Ağanlar Yachts Tersanesi</strong>&apos;nde 240 gün (8 ay) süren kapsamlı bir bakım ve yenileme sürecinden geçti.</p>
<h3>Marinsis Mühendislik Kapsamı (Ağanlar Yachts — Bodrum)</h3>
<p>Bu üst düzey refit projesi kapsamında yatın tüm zayıf akım, güvenlik, konfor ve eğlence altyapısı <strong>Marinsis</strong> mühendislik ekibi tarafından baştan aşağı yenilenerek anahtar teslim devreye alındı:</p>
<ul>
<li><strong>Ses Sistemleri:</strong> İç salon, kabin ve güverte alanlarında marine standartlarında yüksek çözünürlüklü ses dağıtımı.</li>
<li><strong>Alarm Sistemleri:</strong> Çok bölgeli akıllı tekne güvenlik ve izinsiz giriş algılama altyapısı.</li>
<li><strong>Kamera Sistemleri:</strong> Güverte, çevre ve makine dairesi için yüksek çözünürlüklü marine IP kamera ve kayıt sistemi.</li>
<li><strong>Yangın Sistemleri:</strong> Makine dairesi ve yaşam mahalleri için uluslararası denizcilik normlarına uygun yangın algılama ve uyarı sistemleri.</li>
<li><strong>Otomasyon Sistemleri:</strong> Aydınlatma, iklimlendirme ve tekne içi akıllı kontrol entegrasyonu.</li>
</ul>
<p><strong>Basında Proje Haberi:</strong> <a href="https://www.turkiyegazetesi.com.tr/ekonomi/milyon-dolarlik-yat-turkiyede-562513" target="_blank" rel="noopener noreferrer">Türkiye Gazetesi — Milyon Dolarlık Yat Türkiye&apos;de (30 Mayıs 2018)</a></p>`,
      coverImage: "/uploads/marinsis/projects/almasarrah-aganlar-bodrum.jpg",
      galleryJson: JSON.stringify(["/uploads/marinsis/projects/almasarrah-aganlar-bodrum.jpg"]),
      systemsJson: JSON.stringify([
        "Ses Sistemleri",
        "Alarm Sistemleri",
        "Kamera Sistemleri",
        "Yangın Sistemleri",
        "Otomasyon Sistemleri",
      ]),
      status: "active",
      featured: 1,
      createdAt: now,
    })
    .onConflictDoNothing();

  for (const proj of raw.projects || []) {
    const coverImage = copyAsset(proj.coverFile);
    const gallery = (proj.galleryFiles || []).map((f: string) => copyAsset(f)).filter(Boolean);
    await db
      .insert(schema.projects)
      .values({
        wpId: proj.wpId,
        title: proj.title,
        slug: proj.slug,
        clientName: proj.clientName,
        vesselType: proj.vesselType,
        vesselName: proj.vesselName,
        projectDate: proj.projectDate,
        location: proj.location,
        summary: proj.summary,
        contentHtml: proj.contentHtml,
        coverImage,
        galleryJson: JSON.stringify(gallery),
        systemsJson: JSON.stringify(proj.systems || []),
        status: "active",
        featured: 1,
        createdAt: now,
      })
      .onConflictDoNothing();
  }

  // 6. Migrate Partner Brands (21 real brands)
  let brandCount = 0;
  for (let i = 0; i < (raw.partnerBrands || []).length; i++) {
    const b = raw.partnerBrands[i];
    const logoUrl =
      b.slug === "rockford-fosgate"
        ? "/uploads/marinsis/2021/10/rockford-fosgate-dark.png"
        : copyAsset(b.file);
    if (!logoUrl) continue;
    await db
      .insert(schema.partnerBrands)
      .values({
        name: b.name,
        slug: b.slug,
        logoUrl,
        category: b.category,
        sortOrder: i + 1,
      })
      .onConflictDoNothing();
    brandCount++;
  }

  // 7. Curated Editorial Gallery Albums using REAL Marinsis photos
  const albums = [
    {
      title: "M/Y Primero (34.11m Leopard Superyat)",
      slug: "my-primero-34m-superyat",
      category: "Referans Proje",
      description:
        "34.11m Leopard Yachts M/Y Primero superyatında Marinsis tarafından tamamlanan kamera, alarm, yangın, perde/panjur otomasyonu, TV, ses ve elektronik sistemleri.",
      coverImage: "/uploads/marinsis/projects/primero-34m-superyacht.jpg",
      photos: [
        {
          url: "/uploads/marinsis/projects/primero-34m-superyacht.jpg",
          caption: "M/Y Primero (34.11m) — Kamera, Alarm, Yangın, Perde/Panjur Otomasyonu, TV & Ses",
        },
      ],
    },
    {
      title: "Almasarrah 44m — Ağanlar Yachts Bodrum",
      slug: "almasarrah-44m-aganlar-bodrum",
      category: "Referans Proje",
      description:
        "44 metrelik el yapımı Birmanya tiki ahşap kraliyet yatı Almasarrah'ın Ağanlar Yachts Bodrum tersanesinde Marinsis tarafından tamamlanan ses, alarm, kamera, yangın ve otomasyon refit projesi.",
      coverImage: "/uploads/marinsis/projects/almasarrah-aganlar-bodrum.jpg",
      photos: [
        {
          url: "/uploads/marinsis/projects/almasarrah-aganlar-bodrum.jpg",
          caption: "Almasarrah (44m) — Ağanlar Yachts Bodrum · Ses, Alarm, Kamera, Yangın & Otomasyon",
        },
      ],
    },
    {
      title: "Dağlarca Gulet — Bodrum Projesi",
      slug: "daglarca-gulet-bodrum",
      category: "Referans Proje",
      description:
        "Çağdaş İnşaat için Bodrum'da tamamlanan lüks gulet otomasyon, gizli TV, ses, data ve güvenlik sistemleri uygulaması.",
      coverImage: "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg",
      photos: [
        { url: "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum.jpg", caption: "Dağlarca Gulet — Genel Görünüm & Bodrum" },
        { url: "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum2.jpg", caption: "Dağlarca Gulet — İç Mekan Multimedya & Gizli TV" },
        { url: "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum3.jpg", caption: "Dağlarca Gulet — Güverte Ses & Aydınlatma" },
        { url: "/uploads/marinsis/2020/09/daglarca-marinsis-bodrum4.jpg", caption: "Dağlarca Gulet — Köprüüstü ve Sistem Entegrasyonu" },
      ],
    },
    {
      title: "Seyir, Radar & Köprüüstü Sistemleri",
      slug: "seyir-radar-kopruustu",
      category: "Seyir Sistemleri",
      description: "Simrad NSS evo3S, B&G Zeus³S, otopilot ve 3D sonar köprüüstü uygulama örnekleri.",
      coverImage: "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp",
      photos: [
        { url: "/uploads/marinsis/2021/11/bandgzeus3s-scaled.webp", caption: "B&G Zeus³S Yelken Navigasyon Kokpiti" },
        { url: "/uploads/marinsis/2021/11/simradnssevo3s.webp", caption: "Simrad NSS evo3S Çoklu Ekran Kurulumu" },
        { url: "/uploads/marinsis/2021/11/simradautopilot.png", caption: "Simrad Otopilot Kontrol Ünitesi" },
        { url: "/uploads/marinsis/2021/12/balik-bulucu-marinsis-scaled.jpg", caption: "Derin Su Balık Bulucu & Sonar Uygulaması" },
      ],
    },
    {
      title: "Yat Otomasyon, Multimedya & Ses",
      slug: "yat-otomasyon-multimedya-ses",
      category: "Otomasyon & Ses",
      description: "Control4 akıllı yat kontrolü, özel ayna TV çözümleri ve JL Audio / Rockford Fosgate marine ses sistemleri.",
      coverImage: "/uploads/marinsis/2021/12/control4-marinsis-bodrum-1.jpeg",
      photos: [
        { url: "/uploads/marinsis/2021/12/control4-marinsis-bodrum-1.jpeg", caption: "Control4 Yat Otomasyon Arayüzü" },
        { url: "/uploads/marinsis/2021/12/ayna-tv-yat-tekne-bodrum-servis.jpeg", caption: "Yat Kabinleri İçin Özel Ayna TV Uygulaması" },
        { url: "/uploads/marinsis/2021/12/yat-tekne-tv-sistemleri.jpeg", caption: "Gizli Asansörlü Yat TV & Multimedya" },
        { url: "/uploads/marinsis/2021/12/ses-sistemi-top-marinsis-bodrum.jpg", caption: "Marine Sınıfı Dış Mekan Ses Sistemi" },
      ],
    },
    {
      title: "Bodrum Cup & Hizmet Verdiğimiz Tekneler",
      slug: "bodrum-cup-ve-tekneler",
      category: "Denizcilik",
      description: "Motoryat, yelkenli, gulet, sürat teknesi ve ticari gemiler için Bodrum merkezli mühendislik çözümlerimiz.",
      coverImage: "/uploads/marinsis/2021/10/marinsis-bodrum-cup-01.png",
      photos: [
        { url: "/uploads/marinsis/2021/10/marinsis-bodrum-cup-01.png", caption: "Marinsis — Bodrum Cup Denizcilik" },
        { url: "/uploads/marinsis/2021/10/huge-luxury-yacht-cruising-offshore-2021-08-26-22-34-32-utc-scaled.jpg", caption: "Motoryat ve Superbot Elektronik Sistemleri" },
        { url: "/uploads/marinsis/2021/10/yelkenli-marinsis-bodrum.jpeg", caption: "Yelkenli Yat Elektroniği — Bodrum" },
        { url: "/uploads/marinsis/2021/10/bodrum-gulet-marinsis.jpg", caption: "Geleneksel Bodrum Guletleri Modernizasyonu" },
        { url: "/uploads/marinsis/2021/10/bodrum-yolcu-gemisi-cruise-ship-scaled.jpg", caption: "Ticari & Yolcu Gemisi Sistem Çözümleri" },
      ],
    },
  ];

  for (let i = 0; i < albums.length; i++) {
    const a = albums[i];
    await db
      .insert(schema.galleryAlbums)
      .values({
        title: a.title,
        slug: a.slug,
        category: a.category,
        description: a.description,
        coverImage: a.coverImage,
        photosJson: JSON.stringify(a.photos),
        sortOrder: i + 1,
        status: "active",
        createdAt: now,
      })
      .onConflictDoNothing();
  }

  await seedExpandedCatalog();

  console.log(
    `Migration complete! Products: ${prodCount} (+38 expanded), Services: ${srvCount}, Brands: ${brandCount}, Gallery Albums: ${albums.length}`
  );
  process.exit(0);
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
