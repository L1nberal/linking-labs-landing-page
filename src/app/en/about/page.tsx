import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { OFFICE_TOOLS_EN_URL } from "@/lib/site";

export const metadata = pageMeta(
  "en",
  "/en/about",
  "About",
  "Linking Labs makes Office Tools in Vietnam: free online tools for PDF, Word and Markdown files, QR codes and photo backgrounds.",
);

export default function AboutPage() {
  return (
    <TextPage title="About Linking Labs" lead="Linking Labs makes Office Tools in Vietnam. It runs in your browser, with nothing to install.">
      <p>
        <a href={OFFICE_TOOLS_EN_URL}>Office Tools</a> converts PDF, Word and Markdown files, makes QR codes and removes
        image backgrounds. It’s free and needs no account.
      </p>
      <h2>About the articles</h2>
      <p>
        Some <Link href="/en/blog">articles</Link> mention Wedly, Polyglot and Office Tools because we make them. The
        advice works with other tools too.
      </p>
      <p>If you spot a mistake, <Link href="/en/contact">write to us</Link>.</p>
    </TextPage>
  );
}
