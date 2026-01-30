import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Free Strategy Call | Invictus Connect",
  description: "Schedule a free strategy call to determine whether paid advertising is a good fit for your roofing business. No pressure, no obligation.",
};

export default function BookCallLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
