import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import StyledComponentsRegistry from "./lib/registry";
import "./globals.css";
import { uk } from "./i18n/uk";
import { theme } from "./styles/theme";
import {
  SITE_URL,
  INSTAGRAM_PROFILE_URL,
  TELEGRAM_CHAT_URL,
} from "./lib/socialLinks";

// One sans for all text, as in the reference atelier sites; Playfair is kept
// only for the "Vikky Doch" wordmark.
const sans = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

// Variable font: one file covers every weight we use (400–600).
const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

const { seo, footer } = uk;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: seo.title,
    template: "%s | Vikky-doch",
  },
  description: seo.description,
  applicationName: "Vikky-doch",
  authors: [{ name: "Vikky-doch" }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: "/",
    siteName: "Vikky-doch",
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Structured data so Google can show the atelier as a local business
// (address, phones, links) in search and on Maps.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Vikky-doch",
  description: seo.description,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  telephone: ["+380998466361", "+380991424888"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "вул. Пашутінська, 57а",
    addressLocality: "Кропивницький",
    addressCountry: "UA",
  },
  areaServed: "Кропивницький",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "10:00",
      closes: "17:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Пошиття одягу на замовлення",
    itemListElement: uk.services.items.map((item) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.description,
        areaServed: "Кропивницький",
      },
    })),
  },
  knowsAbout: [
    "Пошиття одягу на замовлення",
    "Підгонка та ремонт одягу",
    "Курси крою та шиття",
  ],
  sameAs: [INSTAGRAM_PROFILE_URL, TELEGRAM_CHAT_URL],
  slogan: footer.description,
};

export const viewport: Viewport = {
  themeColor: theme.colors.background.primary,
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  /* Let fixed bars reach the screen edge on iPhones; they pad themselves
     with env(safe-area-inset-*) so nothing sits under the home indicator. */
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uk"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${playfair.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
