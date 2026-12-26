import { CONTACT_EMAIL } from "@/lib/site";

export function ContactEmail() {
  if (!CONTACT_EMAIL) return <>(địa chỉ email đang được cập nhật)</>;
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}
