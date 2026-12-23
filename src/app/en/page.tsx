import { HomePage } from "@/components/HomePage";
import { JsonLd } from "@/components/JsonLd";
import { SiteShell } from "@/components/SiteShell";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata = pageMetadata("en", { fullTitle: profile.headline.en, description: profile.intro.en, path: "/en" });

export default function Page() {
  return (
    <SiteShell locale="en" book>
      <JsonLd data={homeStructuredData("en")} />
      <HomePage locale="en" />
    </SiteShell>
  );
}
