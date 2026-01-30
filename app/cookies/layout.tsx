import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Invictus Connect",
  description: "Cookie Policy for Invictus Connect - Premium Roofing Lead Generation Services",
};

export default function CookiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
