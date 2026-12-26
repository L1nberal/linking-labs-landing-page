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
      <p>
        Each app has its own policy, because the apps process more data than this site does:{" "}
        <a href={`${WEDLY_URL}/bao-mat`} hrefLang="vi">Wedly (in Vietnamese)</a>, <a href={`${POLYGLOT_EN_URL}/privacy`}>Polyglot</a>{" "}
        and <a href={`${OFFICE_TOOLS_EN_URL}/privacy`}>Office Tools</a>.
      </p>

      <h2>What is processed</h2>
      <ul>
        <li>
          <strong>Technical data when you open a page.</strong> Our hosting provider (Vercel) receives your IP address,
          browser type and the page you open, to send you the page and to guard against attacks.
        </li>
        <li>
          <strong>Emails you send.</strong> We use your address and message to reply and to handle your request.
        </li>
        {GA_ID && (
          <li>
            <strong>Visit statistics, only if you agree.</strong> Google Analytics sets cookies and receives the pages you
            view, your device type and your approximate location. Your choice is stored in your browser.
          </li>
        )}
      </ul>
      <p>This site has no accounts and no forms, and it currently shows no ads.</p>

      {GA_ID && (
        <>
          <h2>Changing your analytics choice</h2>
          <p>
            You can click “Change analytics choice” at the bottom of the page at any time. This deletes the site’s
            analytics cookies, and we ask you again.
          </p>
        </>
      )}

      <h2>Sharing and transfers abroad</h2>
      <p>
        We don’t sell personal data. The providers named above may process data on servers outside Vietnam. We may also
        have to hand over data when a competent authority requires it by law.
      </p>

      <h2>How long data is kept</h2>
      <p>
        Emails are kept until your request is settled, or longer if the law requires it. Technical data
        {GA_ID ? " and statistics are" : " is"} kept for as long as the provider’s own terms say.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see, correct, delete or restrict the processing of your data, withdraw consent, object to
        processing, and file a complaint under Vietnamese law. Send your request to the email below.
      </p>

      <h2>Contact</h2>
      <p>{OPERATOR}: <ContactEmail lang="en" /></p>
    </TextPage>
  );
}
