import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolioData";
import { MotionProvider, ScrollProgressBar } from "@/components/MotionPrimitives";
import { ThemeProvider } from "@/components/ThemeProvider";
import {
  StarfieldBackground,
  CustomCursor,
  FloatingBackToTop,
} from "@/components/GlobalEffects";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06090e" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: `${portfolioData.personal.name} — Portfolio`,
  description: `${portfolioData.personal.name}'s personal portfolio showcasing modern, responsive web development projects built with React, Next.js, and TypeScript.`,
  keywords: [
    "Portfolio",
    "Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Software Engineer",
    "Web Development Portfolio",
  ],
  authors: [{ name: portfolioData.personal.name }],
  creator: portfolioData.personal.name,
  openGraph: {
    title: `${portfolioData.personal.name} — Portfolio`,
    description: portfolioData.personal.shortBio,
    type: "website",
    locale: "en_US",
    siteName: `${portfolioData.personal.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioData.personal.name} — Portfolio`,
    description: portfolioData.personal.shortBio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
  try {
    var t = localStorage.getItem('portfolio-theme');
    if (t !== 'light') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgressBar />
            <StarfieldBackground />
            <CustomCursor />
            {children}
            <FloatingBackToTop />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
