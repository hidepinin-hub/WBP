import { siteConfig } from "@/data/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: siteConfig.nameJa,
    alternateName: [siteConfig.nameEn, "ホワイトブリッジパートナーズ", "ホワイトブリッジ"],
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.email,
    foundingDate: siteConfig.establishedOn,
    taxID: siteConfig.corporateNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.headOfficeAddress,
      addressCountry: "JP",
    },
  };
}

export function articleJsonLd(params: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.title,
    description: params.description,
    url: params.url,
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    author: {
      "@type": "Organization",
      name: siteConfig.nameJa,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.nameJa,
    },
  };
}
