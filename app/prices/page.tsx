import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import PricesPage from "../components/pages/PricesPage";
import { uk } from "../i18n/uk";
import { JsonLd, breadcrumbJsonLd } from "../lib/jsonLd";

const { pricesPage } = uk;

export const metadata: Metadata = {
  title: pricesPage.seoTitle,
  description: pricesPage.seoDescription,
  alternates: { canonical: "/prices" },
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "Vikky-doch",
    url: "/prices",
    title: pricesPage.seoTitle,
    description: pricesPage.seoDescription,
  },
};

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd(pricesPage.breadcrumb, "/prices")} />
      <PricesPage />
    </PageShell>
  );
}
