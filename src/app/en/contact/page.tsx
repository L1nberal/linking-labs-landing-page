import Link from "next/link";
import { ContactEmail } from "@/components/ContactEmail";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";

export const metadata = pageMeta(
  "en",
  "/en/contact",
  "Contact",
  "How to reach Linking Labs to report a bug, share an idea or make a request about your personal data.",
);

export default function ContactPage() {
  return (
    <TextPage title="Contact" lead="Email us when something breaks, when you have an idea, or when you have a request about your data.">
      <p>Email: <ContactEmail lang="en" /></p>
      <h2>To help us answer faster</h2>
      <ul>
        <li><strong>Bugs:</strong> tell us which app you were using, the link to the page, and what you clicked just before.</li>
        <li><strong>Data requests:</strong> tell us whether you want to see, correct or delete your data, and write from the email you sign in with.</li>
        <li><strong>Mistakes in an article:</strong> send the title and the sentence that needs fixing.</li>
      </ul>
      <p>Don’t send passwords or verification codes by email. We never ask for them.</p>
      <p>Our <Link href="/en/privacy">privacy policy</Link> explains how we use what you send.</p>
    </TextPage>
  );
}
