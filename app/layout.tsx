import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fly Up North | Aerobatic Flight Experiences in Traverse City, Michigan",
  description:
    "Aerobatic flight experiences over Grand Traverse Bay, based at Cherry Capital Airport (KTVC) in Traverse City, Michigan. 30-minute intro flights and IFR proficiency sessions in a 1995 Zlin 242L.",
  openGraph: {
    title: "Fly Up North | Aerobatic Flight Experiences",
    description:
      "Northern Michigan from a perspective that changes everything. Aerobatic experiences over Grand Traverse Bay.",
    // TODO: replace with real OG image at /public/og.jpg (1200x630)
    images: ["/og.jpg"],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-900 text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
