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
  return {
    title: {
      default: settings.siteTitle,
      template: `%s | Marinsis`,
    },
    description: settings.tagline,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSiteSettings();

  const cssVars = {
    "--brand-primary": settings.brandPrimary || "#ED2B2E",
    "--brand-accent": settings.brandAccent || "#0EA5E9",
    "--brand-dark": settings.brandDark || "#0B111A",
    "--brand-surface": settings.brandSurface || "#F7F8FA",
    "--brand-ink": "#181B20",
  } as React.CSSProperties;

  return (
    <html
      lang="tr"
      className={`${montserrat.variable} ${plusJakarta.variable}`}
      style={cssVars}
    >
      <body className="min-h-screen antialiased selection:bg-[var(--brand-primary)] selection:text-white">
        <QuoteCartProvider>{children}</QuoteCartProvider>
      </body>
    </html>
  );
}
