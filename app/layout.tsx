import type { Metadata } from "next";
import { manropeFont, jakartaFont, poppinsFont } from "@/fonts";
import Navbar from "@/components/Navbar";
import TabBar from "@/components/TabBar";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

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
      className={`${manropeFont.variable} ${jakartaFont.variable} ${poppinsFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <SmoothScroll />
        {children}
        <TabBar />
      </body>
    </html>
  );
}
