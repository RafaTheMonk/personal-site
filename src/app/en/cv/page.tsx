import { CvPage } from "@/components/CvPage";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { getUi } from "@/content/ui";
import { cvContentHash } from "@/lib/cv";
import { pageMetadata } from "@/lib/metadata";

const t = getUi("en").cv;

export const metadata = {
  ...pageMetadata("en", { title: t.title, description: profile.intro.en, path: "/en/cv" }),
  // o npm run cv lê daqui para saber de qual conteúdo o PDF saiu
  other: { "cv-content-hash": cvContentHash() },
};

export default function Page() {
  return (
    <SiteShell locale="en">
      <CvPage locale="en" />
    </SiteShell>
  );
}
