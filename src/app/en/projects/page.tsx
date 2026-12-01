import { ProjectsIndex } from "@/components/ProjectPages";
import { SiteShell } from "@/components/SiteShell";
import { getUi } from "@/content/ui";
import { pageMetadata } from "@/lib/metadata";
import { profile } from "@/content/profile";

const t = getUi("en").projects;

export const metadata = pageMetadata("en", { title: t.title, description: profile.intro.en, path: "/en/projects" });

export default function Page() {
  return (
    <SiteShell locale="en">
      <ProjectsIndex locale="en" />
    </SiteShell>
  );
}
