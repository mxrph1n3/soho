import type { Metadata, Viewport } from "next";
import { AppProviders } from "@/components/providers/AppProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyCallBar } from "@/components/layout/StickyCallBar";
import { SkipLink } from "@/components/layout/SkipLink";
import { PremiumBackground } from "@/components/effects/PremiumBackground";
import { rootMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site-config";
import "@/styles/globals.css";
import "@/styles/mobile.css";

export const metadata: Metadata = rootMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#09090B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang={siteConfig.language}>
      <head>
        <meta charSet="utf-8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
        <link rel="dns-prefetch" href="https://yandex.ru" />
        <link rel="dns-prefetch" href="https://api-maps.yandex.ru" />
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&family=Pinyon+Script&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&family=Pinyon+Script&display=swap"
        />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content={siteConfig.shortName} />
        <meta name="format-detection" content="telephone=yes" />
      </head>
      <body className="flex min-h-screen flex-col antialiased">
        <AppProviders>
          <SkipLink />
        <PremiumBackground>
          <Navbar />
          <main
            id="main-content"
            className="flex-1 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:pb-0"
            role="main"
          >
            {children}
          </main>
          <Footer />
          <StickyCallBar />
        </PremiumBackground>
        </AppProviders>
      </body>
    </html>
  );
}
