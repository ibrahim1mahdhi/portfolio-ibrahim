import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { personal } from "@/data/personal";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = `${personal.name} — Software Engineer & Odoo Developer`;

export const metadata: Metadata = {
  metadataBase: new URL(personal.siteUrl),
  title: { default: title, template: `%s · ${personal.name}` },
  description: personal.description,
  applicationName: personal.name,
  authors: [{ name: personal.name }],
  keywords: [
    "Ibrahim Mahdhi",
    "Software Engineer",
    "Odoo Developer",
    "Odoo 19",
    "Backend Developer",
    "Python",
    "PostgreSQL",
    "DevOps",
    "Tunisia",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: personal.name,
    title,
    description: personal.description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description: personal.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
