import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "../../../../components/layout";
import ProductPage from "../../../../components/pages/ProductPage";
import {
  products,
  getCategory,
  getProduct,
  getSection,
} from "../../../../data/products";

type Props = {
  params: Promise<{ section: string; category: string; slug: string }>;
};

export function generateStaticParams() {
  return products.map((p) => ({
    section: p.section,
    category: p.category,
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, category, slug } = await params;
  return {
    title: getProduct(section, category, slug)?.name ?? "Каталог",
    // Prototype: kept out of search results until the catalogue is real.
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  const { section: sectionSlug, category: categorySlug, slug } = await params;
  const section = getSection(sectionSlug);
  const category = getCategory(sectionSlug, categorySlug);
  const product = getProduct(sectionSlug, categorySlug, slug);
  if (!section || !category || !product) notFound();

  return (
    <PageShell>
      <ProductPage product={product} section={section} category={category} />
    </PageShell>
  );
}
