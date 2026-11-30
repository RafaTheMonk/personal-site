import { notFound } from "next/navigation";

import { ProjectDetail } from "@/components/ProjectPages";
import { SiteShell } from "@/components/SiteShell";
import { getProject, projectsWithPage } from "@/content/projects";
import { projectPath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsWithPage().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata("en", {
    title: project.name,
    description: project.tagline.en,
    path: projectPath("en", project.slug),
  });
}

export default async function Page({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project?.details) notFound();
  return (
    <SiteShell locale="en">
      <ProjectDetail project={project} locale="en" />
    </SiteShell>
  );
}
