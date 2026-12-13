import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Caveat } from "next/font/google";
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
const DESC = "Adagard builds continuous monitoring for independent living, with calm, useful alerts for the families and carers of people living independently.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Adagard | Calm monitoring for independent living", template: "%s | Adagard" },
  description: DESC,
  applicationName: "Adagard",
  keywords: ["independent living", "elderly care monitoring", "carer alerts", "family alerts", "aging in place", "Adagard"],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", url: SITE, siteName: "Adagard", title: "Adagard | Calm monitoring for independent living", description: DESC, locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Adagard | Calm monitoring for independent living", description: DESC },
};

export const viewport: Viewport = { themeColor: "#f6f4ee", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE}/#org`, name: "Adagard", url: SITE, logo: `${SITE}/adagard-logo.png`, email: "contact@adagard.com", contactPoint: { "@type": "ContactPoint", email: "contact@adagard.com", contactType: "customer support", availableLanguage: "en" }, slogan: "Sense the unseen" },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Adagard", description: DESC, publisher: { "@id": `${SITE}/#org` }, inLanguage: "en" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        {children}
      </body>
    </html>
  );
}
