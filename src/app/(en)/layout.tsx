import type { Metadata, Viewport } from "next";
import "../globals.css";
import { SITE_URL } from "@/lib/constants";
import { IntlFooter, IntlHeader, themeScript } from "@/components/intl/IntlChrome";
import { dictionary } from "@/lib/i18n";

const dict = dictionary("en");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: dict.metaTitle,
    template: "%s | China-Poten",
  },
  description: dict.metaDescription,
  openGraph: {
    type: "website",
    siteName: dict.siteName,
    locale: "en_US",
    title: dict.metaTitle,
    description: dict.metaDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#243b6b" },
    { media: "(prefers-color-scheme: dark)", color: "#141a2c" },
  ],
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen bg-[#f2f4f7] font-sans text-[#1f2328] antialiased dark:bg-[#0f1216] dark:text-[#e6e8eb]">
        <IntlHeader locale="en" />
        <main className="mx-auto w-full max-w-[860px] px-3 pb-16 pt-4 pc:px-5 pc:pt-6">{children}</main>
        <IntlFooter locale="en" />
      </body>
    </html>
  );
}
