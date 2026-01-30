import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Invictus Connect",
  description: "Learn about Invictus Connect - We work with roofing companies that want a more consistent and predictable way to generate new business through proven advertising channels.",
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
