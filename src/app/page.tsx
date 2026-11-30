import { HomePage } from "@/components/HomePage";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("pt", { description: profile.intro.pt, path: "/" });

export default function Page() {
  return (
    <SiteShell locale="pt">
      <HomePage locale="pt" />
    </SiteShell>
  );
}
