import { ProjectsIndex } from "@/components/ProjectPages";
import { SiteShell } from "@/components/SiteShell";
import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/content/profile";

const t = getUi("pt").projects;

export const metadata = pageMetadata("pt", { title: t.title, description: profile.intro.pt, path: "/projects" });

export default function Page() {
  return (
    <SiteShell locale="pt">
      <ProjectsIndex locale="pt" />
    </SiteShell>
  );
}
