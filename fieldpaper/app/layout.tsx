import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FieldPaper — You do the work. We do the paperwork.",
  description:
    "FieldPaper turns a voice note or a few bullet points from a job site into a professional estimate, invoice, or contract in under 60 seconds. Built for plumbers, electricians, HVAC techs, and home service pros.",
  openGraph: {
    title: "FieldPaper — You do the work. We do the paperwork.",
    description:
      "Turn a job-site voice note into a professional invoice or estimate in under 60 seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
