import type { Metadata } from "next";
import { Figtree, Inter, Work_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SpringPark Tennis Club | Premium Membership & Court Booking",
  description:
    "Discover championship-quality courts, elite instruction, and premium amenities at SpringPark Tennis Club.",
  keywords: [
    "tennis club",
    "springpark",
    "court booking",
    "tennis membership",
    "tennis leagues",
  ],
  openGraph: {
    title: "SpringPark Tennis Club",
    description:
      "Experience championship-level tennis facilities, top coaching, and a thriving social community.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${figtree.variable} ${workSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
