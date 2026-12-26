import { pageMeta } from "@/lib/i18n";
import { BlogView } from "@/views/BlogView";

export const metadata = pageMeta(
  "en",
  "/en/blog",
  "Articles on weddings and language learning",
  "Practical guides from Linking Labs: Vietnamese wedding invitation wording, QR codes on invitations, learning vocabulary in context and spaced repetition.",
);

export default function BlogPage() {
  return <BlogView lang="en" />;
}
