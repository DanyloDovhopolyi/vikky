import type { Metadata } from "next";
import { PageShell } from "../components/layout";
import CoursePage from "../components/pages/CoursePage";
import { uk } from "../i18n/uk";
import { SITE_URL } from "../lib/socialLinks";
import { JsonLd, breadcrumbJsonLd } from "../lib/jsonLd";

const { coursePage, course } = uk;

export const metadata: Metadata = {
  title: coursePage.seoTitle,
  description: coursePage.seoDescription,
  alternates: { canonical: "/course" },
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: "Vikky-doch",
    url: "/course",
    title: coursePage.seoTitle,
    description: coursePage.seoDescription,
  },
};

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: course.details.title,
  description: coursePage.seoDescription,
  url: `${SITE_URL}/course`,
  inLanguage: "uk",
  provider: { "@id": `${SITE_URL}/#business` },
};

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={courseJsonLd} />
      <JsonLd data={breadcrumbJsonLd(coursePage.breadcrumb, "/course")} />
      <CoursePage />
    </PageShell>
  );
}
