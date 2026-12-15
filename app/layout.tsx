import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";
import SmoothScroll from "./components/SmoothScroll";
import { SAMPLE_CONTENT } from "./content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], weight: ["600"] });

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = "https://adagard.com";
const DESC = "Adagard is an electronics and software product development company: PCB design, firmware, sensor fusion, apps, dashboards and managed manufacturing.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Adagard | Electronics & software product development", template: "%s | Adagard" },
  description: DESC,
  applicationName: "Adagard",
  keywords: ["PCB design", "embedded firmware", "IoT product development", "sensor fusion", "medical wearable", "Adagard"],
  robots: SAMPLE_CONTENT ? { index: false, follow: false } : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", url: SITE, siteName: "Adagard", title: "Adagard | Electronics & software product development", description: DESC, locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Adagard | Electronics & software product development", description: DESC },
};

export const viewport: Viewport = { themeColor: "#f6f4ee", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE}/#org`, name: "Adagard", url: SITE, logo: `${SITE}/adagard-wording.png`, email: "contact@adagard.com", contactPoint: { "@type": "ContactPoint", email: "contact@adagard.com", contactType: "customer support", availableLanguage: "en" }, slogan: "Sense the unseen" },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Adagard", description: DESC, publisher: { "@id": `${SITE}/#org` }, inLanguage: "en" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: `try{var m=new URLSearchParams(location.search).get("motion");if(m)localStorage.motion=m;if(localStorage.motion==="on")document.documentElement.dataset.motion="on"}catch(e){}` }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <SmoothScroll />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
