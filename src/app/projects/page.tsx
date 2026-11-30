import { ProjectsIndex } from "@/components/ProjectPages";
import { SiteShell } from "@/components/SiteShell";
import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";

const t = getUi("pt").projects;

export const metadata = pageMetadata("pt", { title: t.title, description: t.lead, path: "/projects" });

export default function Page() {
  return (
    <SiteShell locale="pt">
      <ProjectsIndex locale="pt" />
    </SiteShell>
  );
}
