import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/data";
import { Effects } from "@/components/Effects";
import { Calico } from "@/components/Calico";

const bodyFace = Roboto({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-body-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.claim,
};
// Single page: one document title lives here; sections carry their own
// headings for on-page sectioning.

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bodyFace.variable}`}>
      <body>
        <Effects />
        <Header />
        <main>{children}</main>
        <Footer />
        <Calico />
      </body>
    </html>
  );
}
