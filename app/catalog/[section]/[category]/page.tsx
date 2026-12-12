import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "../../../components/layout";
import { CategoryPage } from "../../../components/pages/CatalogPage";
import { categories, getCategory, getSection } from "../../../data/products";

type Props = { params: Promise<{ section: string; category: string }> };

export function generateStaticParams() {
  return categories.map((c) => ({ section: c.section, category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, category } = await params;
  return {
    title: getCategory(section, category)?.name ?? "Каталог",
    // Prototype: kept out of search results until the catalogue is real.
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const { section: sectionSlug, category: categorySlug } = await params;
  const section = getSection(sectionSlug);
  const category = getCategory(sectionSlug, categorySlug);
  if (!section || !category) notFound();

  return (
    <PageShell>
      <CategoryPage section={section} category={category} />
    </PageShell>
  );
}
