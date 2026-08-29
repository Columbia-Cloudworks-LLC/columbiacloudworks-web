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
    socialCard: BrandAsset;
  };
  equipQr: {
    heroLockupOnDark: BrandAsset;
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

const columbiaCloudworksSocialCard = createBrandAsset(
  "/brand/logos/Columbia-Cloudworks-Logo-Large.png",
  3005,
  3005,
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
    socialCard: columbiaCloudworksSocialCard,
  },
  equipQr: {
    heroLockupOnDark: createBrandAsset(
      "/brand/logos/EquipQR-Logo-Purple-White-Text.png",
      3965,
      2792,
      "EquipQR logo",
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
  podcastUrl: "https://thecabcall.com",
  tagline: "Small shop. Big data.",
  identitySentence:
    "Columbia Cloudworks is a one-person product studio that builds EquipQR, work-order software for heavy equipment repair, rental, and service shops.",
  homeTitle: "Columbia Cloudworks · Product studio behind EquipQR",
  defaultTitle: "Columbia Cloudworks · EquipQR",
  homeDescription:
    "One-person studio in Monmouth, Illinois building EquipQR, QR-first work-order software for heavy equipment repair, rental, and service shops.",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function createMetadataImage(asset: BrandAsset) {
  return {
    url: absoluteUrl(asset.path),
    width: asset.width,
    height: asset.height,
    alt: asset.alt,
  };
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
      images: [createMetadataImage(brandAssets.columbiaCloudworks.socialCard)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [createMetadataImage(brandAssets.columbiaCloudworks.socialCard)],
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
      name: "Nicholas King",
      email: siteConfig.email,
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
