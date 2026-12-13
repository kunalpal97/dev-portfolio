import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import CatLayer from "@/components/CursorCat";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InteractiveGrid from "@/components/InteractiveGrid";
import ThemeProvider from "@/components/ThemeProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kunalpal.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kunal Pal — Software Engineer (Full-Stack, Frontend & DevOps)",
    template: "%s | Kunal Pal",
  },
  description:
    "Portfolio of Kunal Pal, a Software Engineer specializing in Full-Stack Development, Frontend Engineering (React, Next.js, TypeScript), Backend APIs (FastAPI, Node.js), and DevOps/Cloud (Docker, Kubernetes, Terraform, AWS).",
  keywords: [
    "Kunal Pal",
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Developer",
    "DevOps Engineer",
    "Next.js Portfolio",
    "React",
    "TypeScript",
    "FastAPI",
    "Docker",
    "Kubernetes",
    "Terraform",
    "AWS",
  ],
  authors: [{ name: "Kunal Pal", url: siteUrl }],
  creator: "Kunal Pal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Kunal Pal — Portfolio",
    title: "Kunal Pal — Software Engineer (Full-Stack, Frontend & DevOps)",
    description:
      "Explore projects, experience, tech stack, and technical writing by Kunal Pal — Software Engineer building scalable web apps and cloud infrastructure.",
    images: [
      {
        url: "/projects/portfolio.png",
        width: 1200,
        height: 630,
        alt: "Kunal Pal Software Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kunal Pal — Software Engineer",
    description:
      "Full-Stack, Frontend & DevOps Engineer — projects, experience, and technical blog.",
    creator: "@Kunalpal7981",
    images: ["/projects/portfolio.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "Kunal Pal",
      url: siteUrl,
      email: "mailto:kunalpal460@gmail.com",
      jobTitle: "Software Engineer",
      description:
        "Software Engineer specializing in Full-Stack Development, Frontend Engineering, Backend APIs, and DevOps/Cloud Infrastructure.",
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Python",
        "FastAPI",
        "Flask",
        "Node.js",
        "Docker",
        "Kubernetes",
        "Terraform",
        "AWS",
        "Azure",
      ],
      sameAs: [
        "https://github.com/kunalpal97",
        "https://www.linkedin.com/in/kunal-pal-bb0220235/",
        "https://leetcode.com/u/Kunal_7179/",
        "https://x.com/Kunalpal7981",
      ],
    },
    {
      "@type": "WebSite",
      name: "Kunal Pal — Portfolio",
      url: siteUrl,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <InteractiveGrid />
          <Header />
          {children}
          <CatLayer />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
