import type { Metadata } from "next";
import { Montserrat, Montserrat_Alternates, Geist_Mono } from "next/font/google";
import Header from "@/components/header";
import PageTransition from "@/components/page-transition";
import "./globals.css";
import Footer from "@/components/footer";
import Sponsors from "@/components/sponsors";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const montserratAlternates = Montserrat_Alternates({
  variable: "--font-montserrat-alternates",
  weight: ["900"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tcmedia.org"),
  title: {
    default: "TC Media",
    template: "%s | TC Media",
  },
  description: "TC Media website for classes, events, services, facilities, and volunteer opportunities.",
  applicationName: "TC Media",
  keywords: [
    "TC Media",
    "media classes",
    "events",
    "facilities",
    "services",
    "volunteer",
  ],
  manifest: "/site.webmanifest",
  icons: {
    apple: "/apple-touch-icon.png",
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    siteName: "TC Media",
    title: "TC Media",
    description: "TC Media website for classes, events, services, facilities, and volunteer opportunities.",
    url: "https://tcmedia.ca",
  },
  twitter: {
    card: "summary_large_image",
    title: "TC Media",
    description: "TC Media website for classes, events, services, facilities, and volunteer opportunities.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${montserrat.variable} ${geistMono.variable} ${montserratAlternates.variable} antialiased`}
    >
      <body
        suppressHydrationWarning
        className="2xl:flex 2xl:flex-col gradient-background font-['Montserrat']"
      >
        <main className="w-full h-screen overflow-y-scroll overflow-x-hidden relative 2xl:inline-flex 2xl:flex-col justify-start items-start snap-mandatory snap-y">
          <Header />
          <PageTransition>{children}</PageTransition>
        </main>
      </body>
    </html>
  );
}
