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
  ],
  testimonials: [],
  kvkkHtml: "",
  cookiePolicyHtml: "",
};
