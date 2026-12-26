import { Shell, siteMetadata } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell lang="en">{children}</Shell>;
}
