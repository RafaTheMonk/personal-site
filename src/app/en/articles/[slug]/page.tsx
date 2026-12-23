import { notFound } from "next/navigation";

import { ArticlePage } from "@/components/ArticlePage";
import { SiteShell } from "@/components/SiteShell";
import { writing } from "@/content/more";
import { getArticle } from "@/lib/articles";
import { articleMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return writing.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const article = getArticle((await params).slug);
  return article ? articleMetadata(article) : {};
}

export default async function Page({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  return (
    <SiteShell locale="en">
      <ArticlePage article={article} locale="en" />
    </SiteShell>
  );
}
