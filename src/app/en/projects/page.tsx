import { ProjectsIndex } from "@/components/ProjectPages";
import { SiteShell } from "@/components/SiteShell";
import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";

const t = getUi("en").projects;

export const metadata = pageMetadata("en", { title: t.title, description: t.lead, path: "/en/projects" });

export default function Page() {
  return (
    <SiteShell locale="en">
      <ProjectsIndex locale="en" />
    </SiteShell>
  );
}
