import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LAG Construction — Premium Building & Remodeling",
  description:
    "Premium residential and commercial construction in the greater metro area. New builds, remodeling, kitchen & bath renovations. Licensed & insured. Get a free quote.",
  keywords: ["construction", "remodeling", "home builder", "kitchen renovation", "bathroom remodel", "commercial construction"],
  openGraph: {
    title: "LAG Construction — Building Your Vision Into Reality",
    description: "Premium residential and commercial construction. Built to last — delivered on time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${barlowCondensed.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
