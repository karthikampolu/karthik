import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import SiteChrome from "@/components/site-chrome";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Karthikay Ampolu — Product, Markets & Software",
  description:
    "Karthikay Ampolu builds software products, researches Indian markets and writes a daily business digest. Founder of RunwayCRM, MBA in FinTech & AI.",
  metadataBase: new URL("https://www.karthikampolu.in"),
  openGraph: {
    title: "Karthikay Ampolu — Product, Markets & Software",
    description: "Products shipped, market research, certificates and a daily business digest.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#06070c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <SiteChrome>
          <div className="site-bg" aria-hidden>
            <div className="aurora aurora-1" />
            <div className="aurora aurora-2" />
            <div className="aurora aurora-3" />
          </div>
          <Nav />
        </SiteChrome>
        <main className="flex-1">{children}</main>
        <SiteChrome>
          <Footer />
        </SiteChrome>
      </body>
    </html>
  );
}
