import { CONTACT_EMAIL } from "@/lib/site";

export function ContactEmail({ lang = "vi" }: { lang?: "vi" | "en" }) {
  if (!CONTACT_EMAIL) return <>{lang === "vi" ? "(địa chỉ email đang được cập nhật)" : "(address coming soon)"}</>;
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}
