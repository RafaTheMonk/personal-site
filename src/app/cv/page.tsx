import { CvPage } from "@/components/CvPage";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { cvContentHash } from "@/lib/cv";
import { pageMetadata } from "@/lib/metadata";

const t = getUi("pt").cv;

export const metadata = {
  ...pageMetadata("pt", { title: t.title, description: profile.intro.pt, path: "/cv" }),
  // o npm run cv lê daqui para saber de qual conteúdo o PDF saiu
  other: { "cv-content-hash": cvContentHash() },
};

export default function Page() {
  return (
    <SiteShell locale="pt">
      <CvPage locale="pt" />
    </SiteShell>
  );
}
