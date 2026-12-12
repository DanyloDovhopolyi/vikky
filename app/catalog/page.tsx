import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import CatalogPage from "../components/pages/CatalogPage";

// Prototype: kept out of search results until the catalogue is real.
export const metadata: Metadata = {
  title: "Каталог",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <PageShell>
      <CatalogPage />
    </PageShell>
  );
}
