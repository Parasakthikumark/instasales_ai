import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "InstaSales AI — Turn Instagram Comments Into Sales",
    template: "%s | InstaSales AI",
  },
  description:
    "Auto DM every comment, capture leads, close sales with AI. The #1 Instagram automation platform for creators, coaches, and brands.",
  keywords: [
    "Instagram automation",
    "DM automation",
    "lead capture",
    "Instagram sales",
    "creator tools",
    "AI chatbot",
    "comment to DM",
  ],
  openGraph: {
    title: "InstaSales AI — Turn Instagram Comments Into Sales",
    description:
      "Auto DM every comment, capture leads, close sales with AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className="min-h-screen bg-dark-bg text-white antialiased font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
