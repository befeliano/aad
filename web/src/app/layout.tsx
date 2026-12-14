import type { Metadata, Viewport } from "next";
import { Barlow_Semi_Condensed, Public_Sans, Chivo_Mono } from "next/font/google";
import { LangSync } from "@/components/ui/LangSync";
import "./globals.css";

/* Başlık: DIN geleneğinden dar grotesk — mühendislik/tabela dili.
   Metin: Public Sans — kurumsal, nötr.
   Veri: Chivo Mono — yalnızca ölçülen değerler (spec, yıl, derece). */
const display = Barlow_Semi_Condensed({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  display: "swap",
});

const sans = Public_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const mono = Chivo_Mono({
  variable: "--font-mono",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anatoliaaerodesign.vercel.app"),
  title: {
    default: "Anatolia Aero Design — ESTÜ İHA Takımı",
    template: "%s · Anatolia Aero Design",
  },
  description:
    "Eskişehir Teknik Üniversitesi Anatolia Aero Design insansız hava aracı takımı. TEKNOFEST Savaşan İHA, TÜBİTAK Uluslararası İHA Yarışması ve SAE Aero Design dereceleri.",
  keywords: [
    "Anatolia Aero Design",
    "ESTÜ İHA",
    "insansız hava aracı",
    "Teknofest",
    "Savaşan İHA",
    "Eskişehir Teknik Üniversitesi",
  ],
  icons: {
    icon: [
      { url: "/icons/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/apple-touch-icon.png?v=2",
  },
  openGraph: {
    title: "Anatolia Aero Design — ESTÜ İHA Takımı",
    description:
      "Yarışmalarda derece sahibi öğrenci insansız hava aracı takımı. Sponsorluk ve iş birlikleri için bizimle iletişime geçebilirsiniz.",
    type: "website",
    locale: "tr_TR",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f4f5" },
    { media: "(prefers-color-scheme: dark)", color: "#111316" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* Tema ve dil flash'ını (FOUC) önler — React hydration'dan önce çalışır.
   Dil yalnızca halka açık sayfalarda uygulanıyor: panel Türkçe kalıyor ve
   <html lang> CSS'in uppercase kuralını belirliyor (tr: i → İ, en: i → I). */
const THEME_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('aad-theme');
    if (t === 'dark' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    }
  } catch (e) {}
  try {
    if (localStorage.getItem('aad-lang') === 'en' &&
        location.pathname.indexOf('/panel') !== 0) {
      document.documentElement.lang = 'en';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="tr"
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <LangSync />
        {children}
      </body>
    </html>
  );
}
