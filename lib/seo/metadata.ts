import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: readonly string[];
  noIndex?: boolean;
  ogType?: "website" | "article";
};

export function absoluteUrl(path: string = "/"): string {
  const base = siteConfig.url.replace(/\/$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/" ? base : `${base}${normalizedPath}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = siteConfig.keywords,
  noIndex = false,
  ogType = "website",
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl("/opengraph-image");

  const geoMeta: Record<string, string> = {
    "geo.region": `RU-IVA`,
    "geo.placename": `${siteConfig.city}, ${siteConfig.region}`,
    "geo.position": `${siteConfig.coordinates.latitude};${siteConfig.coordinates.longitude}`,
    ICBM: `${siteConfig.coordinates.latitude}, ${siteConfig.coordinates.longitude}`,
    "business:contact_data:street_address": siteConfig.streetAddress,
    "business:contact_data:locality": siteConfig.city,
    "business:contact_data:region": siteConfig.region,
    "business:contact_data:postal_code": siteConfig.postalCode,
    "business:contact_data:country_name": "Россия",
    "business:contact_data:phone_number": siteConfig.phoneDisplay,
  };

  return {
    title: { absolute: title },
    description,
    keywords: [...keywords],
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
      languages: {
        ru: url,
        "x-default": url,
      },
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
    openGraph: {
      type: ogType,
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — кальянная в ${siteConfig.city}, ${siteConfig.streetAddress}`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: {
        url: ogImage,
        alt: `${siteConfig.name} — lounge-bar в ${siteConfig.city}`,
      },
    },
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "food",
    other: geoMeta,
  };
}

export const rootMetadata: Metadata = {
  ...createPageMetadata({
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    path: "/",
    keywords: siteConfig.seo.keywords,
  }),
  title: {
    default: siteConfig.seo.defaultTitle,
    template: `%s | ${siteConfig.shortName}`,
  },
  applicationName: siteConfig.shortName,
  appleWebApp: {
    capable: true,
    title: siteConfig.shortName,
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: true,
    email: false,
    address: true,
  },
  icons: {
    icon: [{ url: "/icon", type: "image/png" }],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  referrer: "strict-origin-when-cross-origin",
};
