import "./globals.css";
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Navigation from "@/components/Header";
import Footer from "@/components/Footer";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Invictus Connect | Premium Roofing Lead Generation",
  icons: {
    icon: "/favicon.png",
  },
  description:
    "Helping roofing companies generate consistent, high-quality leads through paid advertising. Expert Facebook and Instagram ad campaign management.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${outfit.className} bg-[#050505] selection:bg-primary/30`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
