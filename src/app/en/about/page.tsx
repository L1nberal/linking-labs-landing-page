import Link from "next/link";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { EZ_SPORT_URL, OFFICE_TOOLS_EN_URL, POLYGLOT_EN_URL, WEDLY_URL } from "@/lib/site";

export const metadata = pageMeta(
  "en",
  "/en/about",
  "About",
  "Linking Labs makes small web apps in Vietnam: Polyglot for vocabulary, Office Tools for files, the EZ Sport game and Wedly for wedding invitations.",
);

export default function AboutPage() {
  return (
    <TextPage title="About Linking Labs" lead="Linking Labs makes small websites in Vietnam. Each one does one job, right in your browser.">
      <p>
        <a href={POLYGLOT_EN_URL}>Polyglot</a> teaches you Chinese or Vietnamese words from the things you read, then helps
        you review them with flashcards.
      </p>
      <p>
        <a href={OFFICE_TOOLS_EN_URL}>Office Tools</a> converts PDF, Word and Markdown files, makes QR codes and removes
        image backgrounds. It’s free and needs no account.
      </p>
      <p>
        <a href={EZ_SPORT_URL} hrefLang="vi">EZ Sport</a> is a 3D game set in Đà Nẵng that you play in the browser. Badminton is
        open; table tennis and pickleball come later. The game is in Vietnamese.
      </p>
      <p>
        <a href={`${WEDLY_URL}/en`}>Wedly</a> makes wedding invitations. Choose a template, change the words, then send
        guests a link or a QR code. You can try a design without signing in.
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
