import { HomePage } from "@/components/HomePage";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", { fullTitle: profile.headline.en, description: profile.intro.en, path: "/en" });

export default function Page() {
  return (
    <SiteShell locale="en" book>
      <HomePage locale="en" />
    </SiteShell>
  );
}
