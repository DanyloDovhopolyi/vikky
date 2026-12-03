import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import SizesPage from "../components/pages/SizesPage";
import { uk } from "../i18n/uk";
import { JsonLd, breadcrumbJsonLd } from "../lib/jsonLd";

const { sizesPage } = uk;

export const metadata: Metadata = {
  title: sizesPage.seoTitle,
  description: sizesPage.seoDescription,
  alternates: { canonical: "/sizes" },
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "Vikky-doch",
    url: "/sizes",
    title: sizesPage.seoTitle,
    description: sizesPage.seoDescription,
  },
};

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd(sizesPage.breadcrumb, "/sizes")} />
      <SizesPage />
    </PageShell>
  );
}
