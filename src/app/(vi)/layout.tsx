import { Shell, siteMetadata } from "@/components/Shell";

export { viewport } from "@/components/Shell";
export const metadata = siteMetadata("vi");

export default function VietnameseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <Shell lang="vi">{children}</Shell>;
}
