import type { Metadata } from "next";
import type { Blog } from "@/types/api";

export const SITE_URL = "https://promiseassets.com";
export const SITE_NAME = "Promise Assets Limited";
export const SITE_SHORT_NAME = "Promise Assets";

export const DEFAULT_SEO_TITLE =
  "Promise Assets | Real Estate & Land Investment in Dhaka";
export const DEFAULT_SEO_DESCRIPTION =
  "Discover residential plots, luxury apartments, land share investments, and hospitality developments across Dhaka and Cox's Bazar with Promise Assets Limited.";
export const DEFAULT_OG_IMAGE = "/assets/images/banners/projects-banner.jpg";

export const COMPANY_CONTACT = {
  name: SITE_NAME,
  streetAddress:
    "Khaja Super Market, 2nd to 7th Floor, Kallyanpur Bus Stop, Mirpur Road",
  city: "Dhaka",
  postalCode: "1207",
  country: "BD",
  telephone: "+8809647444444",
  secondaryTelephone: "+8801958063331",
  displayPhone: "09647 444 444",
  email: "info@promiseassets.com",
  socialProfiles: [
    "https://www.facebook.com/p/Promise-Assets-Ltd-61577137644392/",
    "https://www.linkedin.com/company/promise-assets-ltd/",
    "https://www.youtube.com/@PromiseAssetsLtd",
  ],
};

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  keywords?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
}

export function toAbsoluteUrl(pathOrUrl?: string | null): string {
  if (!pathOrUrl) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${SITE_URL}${normalizedPath}`;
}

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : `/${path}`;
  return withLeading.replace(/\/+$/, "");
}

export function buildMetadata({
  title,
  description,
  path,
  image,
  keywords,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
  absoluteTitle = false,
}: BuildMetadataInput): Metadata {
  const canonicalPath = normalizeCanonicalPath(path);
  const canonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;
  const resolvedImage = toAbsoluteUrl(image || DEFAULT_OG_IMAGE);
  const fullOgTitle = absoluteTitle
    ? title
    : title.includes(SITE_SHORT_NAME)
      ? title
      : `${title} | ${SITE_SHORT_NAME}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
          },
        }),
    openGraph: {
      title: fullOgTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      locale: "en_US",
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: resolvedImage,
          alt: fullOgTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullOgTitle,
      description,
      images: [resolvedImage],
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "RealEstateAgent"],
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/assets/images/Web-Logo.png`,
    },
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    description: DEFAULT_SEO_DESCRIPTION,
    email: COMPANY_CONTACT.email,
    telephone: COMPANY_CONTACT.telephone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_CONTACT.streetAddress,
      addressLocality: COMPANY_CONTACT.city,
      postalCode: COMPANY_CONTACT.postalCode,
      addressCountry: COMPANY_CONTACT.country,
    },
    areaServed: [
      { "@type": "City", name: "Dhaka" },
      { "@type": "City", name: "Cox's Bazar" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: COMPANY_CONTACT.telephone,
        contactType: "customer service",
        email: COMPANY_CONTACT.email,
        areaServed: "BD",
        availableLanguage: ["English", "Bengali"],
      },
    ],
    sameAs: COMPANY_CONTACT.socialProfiles,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: SITE_SHORT_NAME,
    url: SITE_URL,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/insights?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(normalizeCanonicalPath(item.path)),
    })),
  };
}

export function buildArticleSchema(blog: Blog, slug: string) {
  const url = `${SITE_URL}/insights/${slug}`;
  const imageUrl = toAbsoluteUrl(blog.banner || blog.card_image || DEFAULT_OG_IMAGE);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: blog.seo_content?.meta_title || blog.title,
    description: blog.seo_content?.meta_description || blog.short_description,
    image: [imageUrl],
    datePublished: blog.created_at,
    dateModified: blog.updated_at || blog.created_at,
    author: {
      "@type": "Organization",
      name: "Promise Assets Editorial Team",
      url: SITE_URL,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
