import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "../../components/layout";
import { SectionPage } from "../../components/pages/CatalogPage";
import { sections, getSection } from "../../data/products";

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const section = getSection((await params).section);
  return {
    title: section?.name ?? "Каталог",
    // Prototype: kept out of search results until the catalogue is real.
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const section = getSection((await params).section);
  if (!section) notFound();

  return (
    <PageShell>
      <SectionPage section={section} />
    </PageShell>
  );
}
