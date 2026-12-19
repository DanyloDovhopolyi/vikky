import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "../../components/layout";
import { LookCategoryPage } from "../../components/pages/LooksPage";
import { lookCategories, getLookCategory } from "../../data/looks";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return lookCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getLookCategory((await params).category);
  return { title: c ? `${c.name} образи` : "Образи" };
}

export default async function Page({ params }: Props) {
  const category = getLookCategory((await params).category);
  if (!category) notFound();
  return (
    <PageShell>
      <LookCategoryPage category={category} />
    </PageShell>
  );
}
