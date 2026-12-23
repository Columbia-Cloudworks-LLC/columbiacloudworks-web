import Image from "next/image";
import Link from "next/link";

import { brandAssets, siteConfig } from "@/lib/site";

type FooterLink = {
  href: string;
  label: string;
  target?: "_blank";
  rel?: string;
};

const internalLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

const externalLinks: readonly FooterLink[] = [
  {
    href: siteConfig.productUrl,
    label: "EquipQR",
  },
  {
    href: siteConfig.productDocsUrl,
    label: "Docs",
    target: "_blank",
    rel: "noopener noreferrer nofollow",
  },
  {
    href: siteConfig.githubRepoUrl,
    label: "GitHub",
    target: "_blank",
    rel: "noopener noreferrer nofollow",
  },
];

export function SiteFooter() {
  const footerIcon = brandAssets.columbiaCloudworks.footerIcon;
  const year = new Date().getFullYear();

  return (
    <footer className="border-border/80 bg-card/40 border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:px-8">
        <div className="text-muted-foreground space-y-3 text-sm">
          <div className="flex items-center gap-3">
            <Image
              src={footerIcon.path}
              alt={footerIcon.alt}
              width={footerIcon.width}
              height={footerIcon.height}
              sizes="1.25rem"
              className="h-5 w-5 object-contain"
            />
            <p className="font-heading text-foreground text-base font-semibold">
              {siteConfig.companyName}
            </p>
          </div>
          <p>{siteConfig.location}</p>
          <p>
            {siteConfig.productName}™ is a product of {siteConfig.companyName}
          </p>
          <p>
            Email:{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-foreground decoration-border hover:text-primary underline underline-offset-4 transition-colors"
            >
              {siteConfig.email}
            </a>
          </p>
          <p>
            © {year} {siteConfig.companyName}
          </p>
        </div>

        <div className="grid gap-8 text-sm sm:grid-cols-2">
          <div className="space-y-3">
            <p className="text-muted-foreground font-mono text-xs tracking-[0.28em] uppercase">
              Company
            </p>
            <ul className="space-y-2">
              {internalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-muted-foreground font-mono text-xs tracking-[0.28em] uppercase">
              Product
            </p>
            <ul className="space-y-2">
              {externalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target={link.target}
                    rel={link.rel}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
