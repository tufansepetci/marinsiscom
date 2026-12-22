import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/settings";
import { QuoteCartProvider } from "@/context/QuoteCartContext";

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");

  const verification: Metadata["verification"] = {};
  if (process.env.GOOGLE_SITE_VERIFICATION) {
    verification.google = process.env.GOOGLE_SITE_VERIFICATION;
  }
  if (process.env.YANDEX_VERIFICATION) {
    verification.yandex = process.env.YANDEX_VERIFICATION;
  }
  if (process.env.BING_SITE_VERIFICATION) {
    verification.other = { "msvalidate.01": process.env.BING_SITE_VERIFICATION };
  }

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: `${settings.siteTitle} | BilCELL Güvencesiyle Bodrum & Ege Yat Elektroniği`,
      template: `%s | Marinsis`,
    },
    description: settings.tagline,
    keywords: [
      "Marinsis",
      "BilCELL",
      "Bodrum deniz elektroniği",
      "Yalıkavak Marina ses sistemi",
      "Milta Bodrum Marina elektronik servisi",
      "Turunç Marina yat elektroniği",
      "Ferretti ses sistemi",
      "Beneteau elektronik servisi",
      "Dufour ses sistemi",
      "Azimut Control4 otomasyon",
      "JL Audio marine",
      "Rockford Fosgate marine",
      "Simrad B&G Raymarine Axiom",
      "yat kaptanı konsiyerj teknik destek Bodrum",
    ],
    openGraph: {
      type: "website",
      locale: "tr_TR",
      alternateLocale: ["en_US"],
      url: baseUrl,
      siteName: "Marinsis Marine Electronic Systems (By BilCELL)",
      title: `${settings.siteTitle} — Bodrum & Ege Yat Elektroniği`,
      description: settings.tagline,
      images: [
        {
          url: "/uploads/marinsis/projects/joy-70m-feadship.jpg",
          width: 1200,
          height: 630,
          alt: "Marinsis Marine Electronic Systems — Bodrum, Yalıkavak, Turunç, Göcek",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${settings.siteTitle} — Marinsis × BilCELL`,
      description: settings.tagline,
      images: ["/uploads/marinsis/projects/joy-70m-feadship.jpg"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    ...(Object.keys(verification).length > 0 ? { verification } : {}),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://marinsis.com").replace(/\/$/, "");

  const cssVars = {
    "--brand-primary": settings.brandPrimary || "#ED2B2E",
    "--brand-accent": settings.brandAccent || "#0EA5E9",
    "--brand-dark": settings.brandDark || "#0B111A",
    "--brand-surface": settings.brandSurface || "#F7F8FA",
    "--brand-ink": "#181B20",
  } as React.CSSProperties;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${baseUrl}/#organization`,
        name: "Marinsis Marine Electronic Systems (By BilCELL)",
        alternateName: ["Marinsis", "BilCELL", "BilCELL Bodrum", "Marinsis Bodrum"],
        url: baseUrl,
        logo: `${baseUrl}${settings.logoLight}`,
        foundingDate: "2000",
        telephone: settings.phone,
        email: settings.email,
        sameAs: [
          "https://marinsis.com",
          "https://bilcell.com",
          settings.instagram,
          settings.facebook,
        ].filter(Boolean),
        address: {
          "@type": "PostalAddress",
          streetAddress: settings.address,
          addressLocality: "Bodrum",
          addressRegion: "Muğla",
          addressCountry: "TR",
        },
        areaServed: [
          "Yalıkavak Marina",
          "Milta Bodrum Marina",
          "Turunç Marina",
          "D-Marin Turgutreis",
          "Ağanlar Yachts Bodrum",
          "D-Marin Didim",
          "Port İasos Güllük",
          "D-Marin Göcek",
          "Netsel Marmaris Marina",
          "Marmaris Yat Marina",
          "Ece Saray Fethiye Marina",
          "IC Çeşme Marina",
          "Setur Kuşadası Marina",
          "Türkiye",
        ],
        knowsAbout: [
          "Ferretti Yachts marine electronics & audio",
          "Beneteau marine electronics & audio",
          "Dufour Yachts marine electronics & audio",
          "Azimut Yachts Control4 & JL Audio",
          "Sunseeker, Princess, Riva, Pershing, Sanlorenzo, Lagoon, Jeanneau, Bavaria, Hanse, Feadship",
          "JL Audio, Rockford Fosgate, Yamaha MusicCast, Marantz, Denon, DALI, Fusion, Sonance",
          "Control4, Crestron, Naviop yacht automation",
          "Simrad, B&G, Lowrance, Raymarine Axiom navigation & radar",
          "FLIR thermal cameras, Axis 316L marine CCTV, Ajax marine alarms, Starlink Maritime, Peplink 5G",
          "Yacht captain, crew & concierge technical support Bodrum Aegean",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: "Marinsis Marine Electronic Systems",
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: ["tr-TR", "en-US"],
      },
    ],
  };

  return (
    <html
      lang="tr"
      className={`${montserrat.variable} ${plusJakarta.variable}`}
      style={cssVars}
    >
      <body className="min-h-screen antialiased selection:bg-[var(--brand-primary)] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <QuoteCartProvider>{children}</QuoteCartProvider>
      </body>
    </html>
  );
}
