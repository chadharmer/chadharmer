import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/CaseStudy";
import { caseStudies, caseStudyBySlug } from "@/lib/case-studies";
import { images } from "@/lib/images";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) return {};
  const lead = c.hero.kind === "wide" || c.hero.kind === "aside" ? c.hero.image : c.hero.images[0];
  const im = images[lead];
  return {
    title: c.seo.title,
    description: c.seo.description,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: {
      title: `${c.seo.title} · Chad Harmer`,
      description: c.seo.description,
      url: `/work/${c.slug}`,
      siteName: "Chad Harmer",
      type: "article",
      locale: "en_US",
      images: [{ url: im.src, width: im.width, height: im.height, alt: im.alt }],
    },
    twitter: { card: "summary_large_image", title: `${c.seo.title} · Chad Harmer`, description: c.seo.description },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const c = caseStudyBySlug(slug);
  if (!c) notFound();
  return <CaseStudyView c={c} />;
}
