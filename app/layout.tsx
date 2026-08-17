import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { manropeFont } from "@/fonts";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Galang | Creative Full Stack Developer",
  description:
    "Portofolio Galang — full stack developer spesialis Laravel, React, dan Next.js. Membangun web aplikasi modern dengan performa tinggi dan pengalaman 3D interaktif.",
  keywords: [
    "full stack developer",
    "web developer",
    "Laravel",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "portfolio",
    "Galang",
    "SukmaCode",
  ],
  authors: [{ name: "Galang", url: "https://github.com/SukmaCode" }],
  creator: "Galang",
  publisher: "Galang",

  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://sukmacode-portfolio.vercel.app",
    siteName: "Galang Portfolio",
    title: "Galang | Creative Full Stack Developer",
    description:
      "Portofolio Galang — full stack developer spesialis Laravel, React, dan Next.js.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Galang Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Galang | Creative Full Stack Developer",
    description:
      "Portofolio Galang — full stack developer spesialis Laravel, React, dan Next.js.",
    images: ["/og-image.png"],
  },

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

  alternates: {
    canonical: "https://sukmacode-portfolio.vercel.app",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${manropeFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
