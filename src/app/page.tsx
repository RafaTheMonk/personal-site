import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata = pageMetadata("pt", { fullTitle: profile.headline.pt, description: profile.intro.pt, path: "/" });

export default function Page() {
  return (
    <SiteShell locale="pt" book>
      <JsonLd data={homeStructuredData("pt")} />
      <HomePage locale="pt" />
    </SiteShell>
  );
}
