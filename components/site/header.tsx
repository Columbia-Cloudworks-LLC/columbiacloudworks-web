import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { brandAssets, siteConfig } from "@/lib/site";

const navLinks = [
  {
    href: siteConfig.productUrl,
    label: siteConfig.productName,
  },
  {
    href: "/about",
    label: "About",
  },
  {
    href: "/#contact",
    label: "Contact",
  },
] as const;

export function SiteHeader() {
  const headerLogo = brandAssets.columbiaCloudworks.headerLogo;

  return (
    <header className="border-border/80 bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={siteConfig.brandName}
          className="focus-visible:ring-primary focus-visible:ring-offset-background min-w-0 transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <Image
            src={headerLogo.path}
            alt={headerLogo.alt}
            width={headerLogo.width}
            height={headerLogo.height}
            sizes="(min-width: 640px) 4.5rem, 4rem"
            className="h-16 w-16 object-contain sm:h-[4.5rem] sm:w-[4.5rem]"
            priority
          />
        </Link>

        <div className="flex items-center gap-3 sm:gap-4">
          <nav aria-label="Primary">
            <ul className="text-muted-foreground flex items-center gap-4 text-sm sm:gap-6">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-foreground focus-visible:ring-primary focus-visible:ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href={siteConfig.productUrl}
            className={buttonVariants({
              size: "sm",
              className: "hidden sm:inline-flex",
            })}
          >
            Open EquipQR
          </Link>
        </div>
      </div>
    </header>
  );
}
