import { pageMeta } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { HomeView } from "@/views/HomeView";

export const metadata = pageMeta("en", "/en", { absolute: SITE_TITLE.en }, SITE_DESCRIPTION.en);

export default function HomePage() {
  return <HomeView lang="en" />;
}
