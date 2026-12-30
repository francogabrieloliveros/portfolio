import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/data";
import { Effects } from "@/components/ui/Effects";
import { Calico } from "@/components/ui/Calico";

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
