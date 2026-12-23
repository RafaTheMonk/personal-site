import { HomePage } from "@/components/HomePage";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("pt", { fullTitle: profile.headline.pt, description: profile.intro.pt, path: "/" });

export default function Page() {
  return (
    <SiteShell locale="pt" book>
      <HomePage locale="pt" />
    </SiteShell>
  );
}
