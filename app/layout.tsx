import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import {
  absoluteUrl,
  brandAssets,
  createMetadataIcon,
  createMetadataImage,
  siteConfig,
} from "@/lib/site";

import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.defaultTitle,
  description: siteConfig.homeDescription,
  applicationName: siteConfig.brandName,
  icons: {
    icon: [createMetadataIcon(brandAssets.columbiaCloudworks.metadataIcon)],
    apple: [
      createMetadataIcon(brandAssets.columbiaCloudworks.metadataAppleIcon),
    ],
    shortcut: [createMetadataIcon(brandAssets.columbiaCloudworks.metadataIcon)],
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    url: absoluteUrl("/"),
    title: siteConfig.defaultTitle,
    description: siteConfig.homeDescription,
    siteName: siteConfig.brandName,
    locale: "en_US",
    images: [createMetadataImage(brandAssets.columbiaCloudworks.socialCard)],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.defaultTitle,
    description: siteConfig.homeDescription,
    images: [createMetadataImage(brandAssets.columbiaCloudworks.socialCard)],
  },
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} dark scroll-smooth`}
    >
      <body className="bg-background text-foreground min-h-screen antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
