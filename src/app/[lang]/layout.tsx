import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { personal } from "@/data/personal";
import { alternates, locales, ogLocales } from "@/i18n/config";
import { assertLocale, getDictionary } from "@/i18n";
import { themeInitScript } from "@/lib/theme";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  const description = personal.description[lang];

  return {
    metadataBase: new URL(personal.siteUrl),
    title: { default: dict.meta.title, template: `%s · ${personal.name}` },
    description,
    applicationName: personal.name,
    authors: [{ name: personal.name }],
    keywords: [personal.name, ...dict.meta.keywords],
    alternates: alternates(lang),
    openGraph: {
      type: "website",
      url: `/${lang}`,
      siteName: personal.name,
      title: dict.meta.title,
      description,
      locale: ogLocales[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocales[l]),
    },
    twitter: { card: "summary_large_image", title: dict.meta.title, description },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
  ],
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);

  return (
    <html lang={lang} suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <head>
        {/* Applies the saved theme before the first paint (no flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-sm text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {dict.nav.skipToContent}
        </a>
        <Navbar lang={lang} dict={dict.nav} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
      </body>
    </html>
  );
}
