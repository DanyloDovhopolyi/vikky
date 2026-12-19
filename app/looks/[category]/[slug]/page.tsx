import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "../../../components/layout";
import LookPage from "../../../components/pages/LooksPage/LookPage";
import { looks, getLook, getLookCategory } from "../../../data/looks";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return looks.map((l) => ({ category: l.category, slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, slug } = await params;
  const look = getLook(category, slug);
  return look
    ? {
        title: `Образ «${look.name}»`,
        description: look.description,
        openGraph: { images: [look.photo.src] },
      }
    : { title: "Образи" };
}

export default async function Page({ params }: Props) {
  const { category: c, slug } = await params;
  const category = getLookCategory(c);
  const look = getLook(c, slug);
  if (!category || !look) notFound();
  return (
    <PageShell>
      <LookPage look={look} category={category} />
    </PageShell>
  );
}
