import type { Metadata } from "next";
import localFont from "next/font/local";
import { Header, Footer, MobileContactBar } from "@/components/shell";
import { siteUrl } from "@/lib/seo";
import "./globals.css";
import "./experience.css";

const instrument = localFont({
  src: [
    { path: "../public/fonts/instrument-sans-400.ttf", weight: "400" },
    { path: "../public/fonts/instrument-sans-500.ttf", weight: "500" },
    { path: "../public/fonts/instrument-sans-600.ttf", weight: "600" },
    { path: "../public/fonts/instrument-sans-700.ttf", weight: "700" },
  ],
  variable: "--font-sans",
  display: "swap",
});
const mono = localFont({
  src: "../public/fonts/ibm-plex-mono-400.ttf",
  variable: "--font-mono",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arch Studios · Drawn. Rendered. Built.",
    template: "%s · Arch Studios",
  },
  description:
    "Architecture, interiors and landscapes, crafted with care. A multidisciplinary design practice based in Kolkata.",
  applicationName: "Arch Studios",
  icons: { icon: "/icon.svg" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrument.variable} ${mono.variable}`}>
      <body id="top">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <MobileContactBar />
      </body>
    </html>
  );
}
