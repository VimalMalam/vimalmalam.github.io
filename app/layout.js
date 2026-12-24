import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { siteConfig, getSiteUrl } from "@/content/site";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { PageTransition } from "@/components/layout/PageTransition";
import { Footer } from "@/components/layout/Footer";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = getSiteUrl();
const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0B1424" },
    { media: "(prefers-color-scheme: light)", color: "#E8F0F4" },
  ],
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.seo.homeTitle,
    template: "%s",
  },
  description: siteConfig.seo.homeDescription,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Vimal Malam",
    "Malam Vimal",
    "VimalMalam",
    "Full Stack Developer in Ahmedabad",
    "React and Node.js developer",
    "Express.js",
    "MySQL",
    "REST API",
    "JWT authentication",
    "Firebase",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.homeTitle,
    description: siteConfig.seo.homeDescription,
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
  ...(googleVerification
    ? {
        verification: {
          google: googleVerification,
        },
      }
    : {}),
};

const preferencesInitScript = `
(function() {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem('vm_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      root.dataset.theme = savedTheme;
    }
    var savedMotion = localStorage.getItem('vm_reduced_motion');
    var osReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (savedMotion === 'true' || (savedMotion === null && osReduced)) {
      root.dataset.reducedMotion = 'true';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-reduced-motion="false"
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preferencesInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="flex min-h-screen flex-col"
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <PreferencesProvider>
          <SmoothScrollProvider>
            <Navbar />
            <ScrollProgressBar />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </SmoothScrollProvider>
        </PreferencesProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
