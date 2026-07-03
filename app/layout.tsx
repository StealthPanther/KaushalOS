import type { Metadata } from "next";
import { Space_Grotesk, Syne } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { personalInfo, aboutMe } from "@/data/portfolio";
import { AmbientBackground } from "@/components/ui/ambient-background";

const inter = Space_Grotesk({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Syne({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${personalInfo.name} | ${personalInfo.role}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: aboutMe.intro,
  keywords: ["Software Engineer", "Full Stack Developer", "Portfolio", personalInfo.name],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kaushalos.com", // Example URL
    title: `${personalInfo.name} | ${personalInfo.role}`,
    description: aboutMe.intro,
    siteName: `${personalInfo.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | ${personalInfo.role}`,
    description: aboutMe.intro,
  },
};

import { PageReveal } from "@/components/ui/page-reveal";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <PageReveal />
          <AmbientBackground />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
