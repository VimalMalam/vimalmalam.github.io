import {
  Bricolage_Grotesque,
  Instrument_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { siteConfig } from "@/content/site";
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

export const metadata = {
  title: siteConfig.seo.homeTitle,
  description: siteConfig.seo.homeDescription,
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
      <body className="flex min-h-screen flex-col">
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
