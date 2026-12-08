import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

import { siteConfig } from "@/config/site";
import { seoConfig } from "@/config/seo";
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
  metadataBase: new URL(siteConfig.url),

  title: {
    default: seoConfig.defaultTitle,
    template: seoConfig.titleTemplate,
  },

  description: seoConfig.description,

  applicationName: "Himanshu Pandey Portfolio",

  keywords: [...siteConfig.keywords],

  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.url,
    },
  ],

  creator: siteConfig.name,

  publisher: siteConfig.name,

  category: "Technology",

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },

  verification: {
    google: seoConfig.googleVerification,
  },

  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080B14",
  colorScheme: "dark",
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
