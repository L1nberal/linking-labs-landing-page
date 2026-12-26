import { pageMeta } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { HomeView } from "@/views/HomeView";

export const metadata = pageMeta("vi", "/", { absolute: SITE_TITLE.vi }, SITE_DESCRIPTION.vi);

export default function HomePage() {
  return <HomeView lang="vi" />;
}
