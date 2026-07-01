import type { Metadata } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Le Huy — Fullstack Developer",
  description:
    "Portfolio of Le Huy, a fullstack developer building reliable web products from API to interface.",
  openGraph: {
    title: "Le Huy — Fullstack Developer",
    description:
      "Portfolio of Le Huy, a fullstack developer building reliable web products from API to interface.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sourceSerif.variable} ${ibmPlex.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
