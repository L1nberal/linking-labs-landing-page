import { ContactEmail } from "@/components/ContactEmail";
import { TextPage } from "@/components/TextPage";
import { pageMeta } from "@/lib/i18n";
import { formatDate, GA_ID, OFFICE_TOOLS_EN_URL, OPERATOR, POLYGLOT_EN_URL, PRIVACY_UPDATED, WEDLY_URL } from "@/lib/site";

export const metadata = pageMeta(
  "en",
  "/en/privacy",
  "Privacy policy",
  "What data linking-labs.site processes, what it is used for, and the rights you have.",
);

// Keep this in step with the Vietnamese page. Update both before adding ads, forms or any other tracking.
export default function PrivacyPage() {
  return (
    <TextPage
      title="Privacy policy"
      lead={`This policy covers linking-labs.site, run by ${OPERATOR}. Last updated: ${formatDate(PRIVACY_UPDATED, "en")}.`}
    >
      <h2>What this site receives</h2>
      <ul>
        <li>
          <strong>When you open a page:</strong> Vercel, which hosts the site, receives your IP address, browser type and
          the page you open, to send you the page and guard against attacks.
        </li>
        <li><strong>When you send an email:</strong> I use your address and message to reply to you.</li>
        {GA_ID && (
          <li>
            <strong>When you allow statistics:</strong> Google Analytics uses cookies to record the pages you view, your
            device type and your approximate location. To change your mind, click “Change analytics choice” at the bottom
            of the page.
          </li>
        )}
      </ul>

      <h2>How data is kept and shared</h2>
      <p>
        I don’t sell your data, and I only hand it to the authorities when the law requires it. Emails are kept until your
        request is settled, or longer if the law requires it. {GA_ID ? "Vercel and Google keep" : "Vercel keeps"} the rest
        for as long as their own terms say, possibly on servers outside Vietnam.
      </p>

      <h2>Your rights</h2>
      <p>
        You can see, correct or delete your data, restrict or object to its use, withdraw your consent, and file a
        complaint under Vietnamese law. Just email {OPERATOR}: <ContactEmail lang="en" />
      </p>

      <h2>Other sites</h2>
      <p>
        Each site has its own policy: <a href={`${OFFICE_TOOLS_EN_URL}/privacy`}>Office Tools</a>,{" "}
        <a href={`${WEDLY_URL}/bao-mat`} hrefLang="vi">Wedly (in Vietnamese)</a> and{" "}
        <a href={`${POLYGLOT_EN_URL}/privacy`}>Polyglot</a>.
      </p>
    </TextPage>
  );
}
