import type { Metadata } from "next";
import { BUSINESS_INFO } from "@/data/business";

export const OG_IMAGE_PATH = "/img/WhatsApp Image 2026-12-13 at 5.53.57 PM.jpeg";
export const OG_IMAGE_URL = `${BUSINESS_INFO.websiteUrl}/img/WhatsApp%20Image%202026-12-13%20at%205.53.57%20PM.jpeg`;

export const DEFAULT_OG_IMAGE = {
  url: OG_IMAGE_PATH,
  width: 1600,
  height: 1200,
  alt: `Bridal mehndi design by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.city}`,
};

interface PageMetadataOptions {
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImagePath?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  ogImageAlt?: string;
  absoluteTitle?: boolean;
}

/**
 * Builds consistent route-level metadata with self-referencing canonical,
 * OpenGraph URL, and Twitter metadata inherited from the canonical .online domain.
 */
export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  ogTitle,
  ogDescription,
  ogImagePath,
  ogImageWidth,
  ogImageHeight,
  ogImageAlt,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const fullUrl =
    canonicalPath === "/"
      ? `${BUSINESS_INFO.websiteUrl}/`
      : `${BUSINESS_INFO.websiteUrl}${canonicalPath}`;

  const resolvedOgImagePath = ogImagePath ?? OG_IMAGE_PATH;
  const ogImage = {
    url: resolvedOgImagePath,
    width:
      ogImagePath !== undefined
        ? (ogImageWidth ?? undefined)
        : DEFAULT_OG_IMAGE.width,
    height:
      ogImagePath !== undefined
        ? (ogImageHeight ?? undefined)
        : DEFAULT_OG_IMAGE.height,
    alt: ogImageAlt ?? DEFAULT_OG_IMAGE.alt,
  };

  const resolvedOgTitle =
    ogTitle ?? (absoluteTitle ? title : `${title} | ${BUSINESS_INFO.name}`);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: ogDescription ?? description,
      url: fullUrl,
      siteName: BUSINESS_INFO.name,
      images: [ogImage],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: ogDescription ?? description,
      images: [resolvedOgImagePath],
    },
  };
}

export const BUSINESS_ENTITY_ID = `${BUSINESS_INFO.websiteUrl}/`;

export const BUSINESS_PROVIDER_REF = {
  "@type": "LocalBusiness",
  "@id": BUSINESS_ENTITY_ID,
  name: BUSINESS_INFO.name,
};

/**
 * Builds the single root LocalBusiness JSON-LD entity from verified business details.
 */
export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS_INFO.name,
    description: `Bridal, engagement, traditional, and customized portrait mehndi designs by ${BUSINESS_INFO.name} in ${BUSINESS_INFO.address.street}, ${BUSINESS_INFO.address.city}, ${BUSINESS_INFO.address.state}.`,
    image: OG_IMAGE_URL,
    logo: `${BUSINESS_INFO.websiteUrl}${BUSINESS_INFO.logo.src}`,
    "@id": BUSINESS_ENTITY_ID,
    url: BUSINESS_ENTITY_ID,
    telephone: BUSINESS_INFO.phoneInternational,
    hasMap: BUSINESS_INFO.googleMapsUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BUSINESS_INFO.address.plusCode}, ${BUSINESS_INFO.address.street}`,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.countryCode,
    },
  };
}

interface ServiceJsonLdOptions {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}

/**
 * Builds a Service JSON-LD object referencing the root LocalBusiness entity via @id.
 */
export function buildServiceJsonLd({
  name,
  serviceType,
  description,
  path,
}: ServiceJsonLdOptions) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${BUSINESS_INFO.websiteUrl}${path}`,
    provider: BUSINESS_PROVIDER_REF,
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Builds a schema.org BreadcrumbList JSON-LD object using the canonical .online domain.
 */
export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item:
        item.path === "/"
          ? `${BUSINESS_INFO.websiteUrl}/`
          : `${BUSINESS_INFO.websiteUrl}${item.path}`,
    })),
  };
}
