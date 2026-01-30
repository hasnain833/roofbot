import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Invictus Connect",
  description: "Privacy Policy for Invictus Connect - Premium Roofing Lead Generation Services",
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
