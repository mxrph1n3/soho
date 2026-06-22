import { menuSections } from "@/lib/menu-data";
import { getYandexMapUrl } from "@/lib/map";
import { absoluteUrl } from "@/lib/seo/metadata";
import { navLinks, pageSeo, siteConfig } from "@/lib/site-config";

const siteRoot = siteConfig.url.replace(/\/$/, "");

const LOGO_URL = absoluteUrl("/images/logo-soho-lounge.png");
const HERO_IMAGE_URL = absoluteUrl("/images/hero-hookah.webp");
const GALLERY_IMAGE_URL = absoluteUrl("/images/gallery-atmosphere.webp");

function openingHoursSpecification() {
  return siteConfig.openingHours.map((slot) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: slot.dayOfWeek,
    opens: slot.opens,
    closes: slot.closes,
  }));
}

function postalAddressJsonLd() {
  return {
    "@type": "PostalAddress",
    streetAddress: siteConfig.streetAddress,
    addressLocality: siteConfig.city,
    addressRegion: siteConfig.region,
    postalCode: siteConfig.postalCode,
    addressCountry: siteConfig.country,
  };
}

function contactPointsJsonLd() {
  return siteConfig.phones.map((phone, index) => ({
    "@type": "ContactPoint",
    telephone: phone.tel,
    contactType: index === 0 ? "reservations" : "customer service",
    areaServed: {
      "@type": "City",
      name: siteConfig.city,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: siteConfig.region,
      },
    },
    availableLanguage: ["Russian"],
  }));
}

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${siteRoot}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: siteRoot,
    logo: {
      "@type": "ImageObject",
      "@id": `${siteRoot}/#logo`,
      url: LOGO_URL,
      contentUrl: LOGO_URL,
      width: 604,
      height: 322,
      caption: `${siteConfig.name} — логотип`,
    },
    image: { "@id": `${siteRoot}/#logo` },
    description: siteConfig.description,
    telephone: siteConfig.phones.map((p) => p.tel),
    address: postalAddressJsonLd(),
    sameAs: Object.values(siteConfig.social),
    contactPoint: contactPointsJsonLd(),
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${siteRoot}/#website`,
    url: siteRoot,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": `${siteRoot}/#organization` },
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteRoot}/#contacts`,
        inLanguage: siteConfig.language,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      name: "Забронировать стол",
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@type": ["LocalBusiness", "Restaurant", "CafeOrCoffeeShop"],
    "@id": `${siteRoot}/#localbusiness`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: siteRoot,
    telephone: siteConfig.phones.map((p) => p.tel),
    priceRange: siteConfig.priceRange,
    servesCuisine: siteConfig.cuisine,
    keywords: siteConfig.keywords.join(", "),
    image: [
      {
        "@type": "ImageObject",
        "@id": `${siteRoot}/#hero-image`,
        url: HERO_IMAGE_URL,
        contentUrl: HERO_IMAGE_URL,
        caption: `Интерьер ${siteConfig.name} — lounge-bar в ${siteConfig.city}`,
      },
      {
        "@type": "ImageObject",
        "@id": `${siteRoot}/#gallery-image`,
        url: GALLERY_IMAGE_URL,
        contentUrl: GALLERY_IMAGE_URL,
        caption: `Главный зал ${siteConfig.name}`,
      },
      { "@id": `${siteRoot}/#logo` },
    ],
    logo: { "@id": `${siteRoot}/#logo` },
    address: postalAddressJsonLd(),
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.latitude,
      longitude: siteConfig.coordinates.longitude,
    },
    hasMap: getYandexMapUrl(),
    openingHoursSpecification: openingHoursSpecification(),
    hasMenu: `${siteRoot}/#menu`,
    menu: `${siteRoot}/#menu`,
    acceptsReservations: true,
    smokingAllowed: true,
    publicAccess: true,
    amenityFeature: siteConfig.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    contactPoint: contactPointsJsonLd(),
    sameAs: Object.values(siteConfig.social),
    parentOrganization: { "@id": `${siteRoot}/#organization` },
  };
}

export function webPageJsonLd({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: siteConfig.language,
    isPartOf: { "@id": `${siteRoot}/#website` },
    about: { "@id": `${siteRoot}/#localbusiness` },
    primaryImageOfPage: { "@id": `${siteRoot}/#hero-image` },
    breadcrumb: { "@id": `${siteRoot}/#breadcrumb` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["#about-heading", "#contacts-heading", "h1"],
    },
  };
}

export function breadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${siteRoot}/#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.includes("#")
        ? `${siteRoot}${item.path}`
        : absoluteUrl(item.path),
    })),
  };
}

export function siteNavigationJsonLd() {
  return {
    "@type": "ItemList",
    "@id": `${siteRoot}/#navigation`,
    name: "Навигация по сайту",
    itemListElement: navLinks.map((link, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: link.label,
      url: `${siteRoot}${link.href}`,
    })),
  };
}

export function menuJsonLd() {
  return {
    "@type": "Menu",
    "@id": `${siteRoot}/#menu-schema`,
    name: `Меню ${siteConfig.name}`,
    description: `Кальяны, табак, чай и услуги — ${siteConfig.name}, ${siteConfig.city}`,
    inLanguage: siteConfig.language,
    hasMenuSection: menuSections.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      description: section.description,
      hasMenuItem: section.items
        .filter((item) => item.price > 0)
        .map((item) => ({
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          offers: {
            "@type": "Offer",
            price: item.price,
            priceCurrency: "RUB",
            availability: "https://schema.org/InStock",
            eligibleRegion: siteConfig.country,
          },
        })),
    })),
    provider: { "@id": `${siteRoot}/#localbusiness` },
  };
}

export function homeJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      websiteJsonLd(),
      localBusinessJsonLd(),
      webPageJsonLd(pageSeo.home),
      breadcrumbJsonLd([{ name: "Главная", path: "/" }]),
      siteNavigationJsonLd(),
      menuJsonLd(),
    ],
  };
}
