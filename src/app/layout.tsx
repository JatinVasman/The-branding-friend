import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingSocials from "@/components/FloatingSocials";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Branding Friend | Premium Digital Marketing Agency",
  description:
    "Transform your brand with expert social media management, website development, and CRM solutions. The Branding Friend delivers results that speak.",
  keywords: [
    "digital marketing",
    "branding",
    "social media management",
    "website development",
    "CRM",
    "The Branding Friend",
  ],
  openGraph: {
    title: "The Branding Friend | Premium Digital Marketing Agency",
    description:
      "Transform your brand with expert social media management, website development, and CRM solutions.",
    type: "website",
    url: "https://thebrandingfriend.com",
  },
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingSocials />
      </body>
    </html>
  );
}
