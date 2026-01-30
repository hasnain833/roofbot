import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Invictus Connect",
  description: "Terms of Service for Invictus Connect - Premium Roofing Lead Generation Services",
};

export default function TermsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
