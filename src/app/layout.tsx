import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

import { siteConfig } from "@/config/site";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/animations/ScrollProgress";
import MotionProvider from "@/components/providers/MotionProvider";

import "./globals.css";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: "%s | Himanshu Pandey",
  },

  description: siteConfig.description,

  keywords: [...siteConfig.keywords],

  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.github,
    },
  ],

  creator: siteConfig.name,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
          ${inter.variable}
          ${spaceGrotesk.variable}
          ${jetBrainsMono.variable}
          antialiased
        `}
      >
        <a
          href="#main-content"
          className="skip-link"
        >
          Skip to main content
        </a>

        <MotionProvider>
          <ScrollProgress />

          <Navbar />

          {children}

          <Footer />

          <BackToTop />
        </MotionProvider>
      </body>
    </html>
  );
}
