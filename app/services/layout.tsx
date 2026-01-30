import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services | Invictus Connect",
  description: "Roofing lead generation services including paid ads management, campaign strategy, lead funnel optimization, and performance tracking for roofing companies.",
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
