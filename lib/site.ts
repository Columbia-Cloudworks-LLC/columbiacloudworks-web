import type { Metadata } from "next";

type BrandAssetPath = `/${string}`;

export type BrandAsset = Readonly<{
  path: BrandAssetPath;
  width: number;
  height: number;
  alt: string;
}>;

type BrandAssetRegistry = Readonly<{
  columbiaCloudworks: {
    headerLogo: BrandAsset;
    footerIcon: BrandAsset;
    metadataIcon: BrandAsset;
    metadataAppleIcon: BrandAsset;
  };
  equipQr: {
    heroLockupOnDark: BrandAsset;
  };
  founder: {
    headshot: BrandAsset;
  };
}>;

function createBrandAsset(
  path: BrandAssetPath,
  width: number,
  height: number,
  alt: string,
) {
  return {
    path,
    width,
    height,
    alt,
  } as const;
}

const columbiaCloudworksHeaderLogo = createBrandAsset(
  "/brand/logos/Columbia-Cloudworks-Logo-Medium.png",
  500,
  500,
  "Columbia Cloudworks logo",
);

const columbiaCloudworksMetadataIcon = createBrandAsset(
  "/brand/icons/Columbia-Cloudworks-Icon-Medium.png",
  500,
  500,
  "Columbia Cloudworks icon",
);

export const brandAssets = {
  columbiaCloudworks: {
    headerLogo: columbiaCloudworksHeaderLogo,
    footerIcon: createBrandAsset(
      "/brand/icons/Columbia-Cloudworks-Icon-Small.png",
      100,
      100,
      "Columbia Cloudworks icon",
    ),
    metadataIcon: columbiaCloudworksMetadataIcon,
    metadataAppleIcon: columbiaCloudworksMetadataIcon,
  },
  equipQr: {
    heroLockupOnDark: createBrandAsset(
      "/brand/logos/EquipQR-Logo-Purple-White-Text.png",
      3965,
      2792,
      "EquipQR logo",
    ),
  },
  founder: {
    headshot: createBrandAsset(
      "/brand/founder/nicholas-king.jpg",
      2048,
      2048,
      "Portrait of Nicholas King",
    ),
  },
} satisfies BrandAssetRegistry;

export const siteConfig = {
  brandName: "Columbia Cloudworks",
  companyName: "Columbia Cloudworks LLC",
  email: "nicholas.king@columbiacloudworks.com",
  location: "Monmouth, Illinois",
  siteUrl: "https://columbiacloudworks.com",
  productName: "EquipQR",
  productUrl: "https://equipqr.app",
  productDocsUrl: "https://equipqr.info",
  productPrivacyUrl: "https://equipqr.app/privacy-policy",
  githubRepoUrl: "https://github.com/Columbia-Cloudworks-LLC/EquipQR",
  githubOrgUrl: "https://github.com/Columbia-Cloudworks-LLC",
  changelogUrl:
    "https://github.com/Columbia-Cloudworks-LLC/EquipQR/blob/main/CHANGELOG.md",
  statusUrl: "https://status.equipqr.app",
  get walkthroughEmailUrl() {
    return `mailto:${this.email}?subject=15-minute%20EquipQR%20walkthrough%20request`;
  },
  podcastUrl: "https://thecabcall.com",
  founder: {
    name: "Nicholas King",
    shortName: "Nick",
    linkedinUrl: "https://www.linkedin.com/in/nicholas-king-ccw/",
    yearsOfExperience: "15+",
  },
  tagline: "Work orders that don't get lost. Invoices that don't get retyped.",
  identitySentence:
    "Columbia Cloudworks is a one-person software company that builds EquipQR, work-order software for heavy equipment repair, rental, and service shops.",
  homeTitle: "Columbia Cloudworks · The company behind EquipQR",
  defaultTitle: "Columbia Cloudworks · EquipQR",
  homeDescription:
    "One-person studio in Monmouth, Illinois building EquipQR, QR-first work-order software for heavy equipment repair, rental, and service shops.",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function createMetadataIcon(asset: BrandAsset) {
  return {
    url: asset.path,
    sizes: `${asset.width}x${asset.height}`,
    type: "image/png",
  } as const;
}

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: siteConfig.brandName,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.companyName,
    url: siteConfig.siteUrl,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Monmouth",
      addressRegion: "Illinois",
      addressCountry: "US",
    },
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: "Founder",
      email: siteConfig.email,
      sameAs: [siteConfig.founder.linkedinUrl],
    },
    sameAs: [siteConfig.productUrl, siteConfig.githubOrgUrl],
    makesOffer: {
      "@type": "Offer",
      url: siteConfig.productUrl,
      itemOffered: {
        "@type": "SoftwareApplication",
        name: siteConfig.productName,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: siteConfig.productUrl,
      },
    },
  };
}
