import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Space_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { BUSINESS } from "@/data/business";
import { SERVICES } from "@/data/services";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

const pageTitle = `${BUSINESS.name} | Electrical, CCTV, Solar, RO & Plumbing`;
const pageDescription =
  "Electrical installation & service, CCTV camera installation & maintenance, Solar Power Systems, RO Water Purifier service, and Plumbing works. Call +91 9786806778 for a site assessment and quotation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: `%s | ${BUSINESS.shortName}`,
  },
  description: pageDescription,
  keywords: [
    BUSINESS.name,
    "CCTV camera installation",
    "CCTV maintenance and repair",
    "security camera upgrades",
    "electrical installation and service",
    "solar power system installation",
    "RO water purifier installation and service",
    "plumbing works",
  ],
  authors: [{ name: BUSINESS.name }],
  creator: BUSINESS.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BUSINESS.name,
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1184,
        height: 880,
        alt: "Illustrative dome security camera installed under a house eave",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: "/favicon.svg",
  },
  category: "business",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6FAF4" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1B13" },
  ],
};

const themeBootstrap = `(function(){try{var saved=localStorage.getItem("se-theme");var dark=saved?saved==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",dark);document.documentElement.style.colorScheme=dark?"dark":"light";}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${siteUrl}/#business`,
  name: BUSINESS.name,
  description:
    "CCTV installation, maintenance, repair and upgrades, plus electrical installation and repair for homes, shops, offices and small industrial sites.",
  telephone: "+919786806778",
  email: BUSINESS.email,
  url: siteUrl,
  image: `${siteUrl}/images/og-cover.jpg`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Electrical and CCTV services",
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.shortDesc,
      },
    })),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[#B7D7A8] selection:text-[#10291D]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
