import Link from "next/link";
import {
  ArrowUpRight,
  CircleOff,
  Hammer,
  Shield,
  UserRound,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createPageMetadata, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About · Columbia Cloudworks · EquipQR",
  description:
    "About Columbia Cloudworks LLC, the one-person product studio in Monmouth, Illinois behind EquipQR.",
  path: "/about",
});

type ExternalLink = {
  href: string;
  label: string;
  target?: "_blank";
  rel?: string;
};

const stance = [
  "Independent repair is a feature.",
  "Shop records belong to the shop.",
  "Columbia Cloudworks will not hold shop data hostage.",
] as const;

const whatWeDoNotDo = [
  "Custom app builds",
  "Staff augmentation",
  "24/7 IT",
  "A second product on the side of EquipQR",
] as const;

const links: readonly ExternalLink[] = [
  { href: siteConfig.productUrl, label: "EquipQR" },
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

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="border-border border-b">
        <div className="mx-auto w-full max-w-6xl px-4 py-18 sm:px-6 sm:py-20 lg:px-8">
          <p className="section-eyebrow">About</p>
          <h1 className="font-heading mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Columbia Cloudworks LLC is a one-person product studio in Monmouth,
            Illinois.
          </h1>
          <p className="text-muted-foreground mt-6 max-w-3xl text-lg leading-8">
            {siteConfig.identitySentence} The same ideas may go to other shop
            floors later. Right now, EquipQR is the only product supported.
          </p>
          <p className="text-muted-foreground mt-4 max-w-3xl text-base leading-7">
            The product is EquipQR: QR-first work-order software for heavy
            equipment repair, rental, and service shops.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={siteConfig.productUrl} className={buttonVariants()}>
              Open EquipQR
            </Link>
            <Link
              href={siteConfig.productDocsUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className={buttonVariants({ variant: "outline" })}
            >
              Read the docs
            </Link>
          </div>
        </div>
      </section>

      <section className="border-border border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <Card>
            <CardHeader>
              <UserRound className="text-primary size-5" />
              <CardTitle>Founder</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-base leading-7">
                Founder: Nick (Nicholas King).
              </p>
              <p className="text-muted-foreground text-base leading-7">
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-foreground decoration-border hover:text-primary underline transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="text-primary size-5" />
              <CardTitle>Stance</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground space-y-3 text-base leading-7">
                {stance.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="border-border border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <Card className="border-warning">
            <CardHeader>
              <CircleOff className="text-warning size-5" />
              <CardTitle>What the studio does not do</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground space-y-3 text-base leading-7">
                {whatWeDoNotDo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Hammer className="text-primary size-5" />
              <CardTitle>Links</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-muted-foreground space-y-3 text-base leading-7">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.target}
                      rel={link.rel}
                      className="text-foreground hover:text-primary inline-flex items-center gap-2 transition-colors"
                    >
                      {link.label}
                      {link.target ? <ArrowUpRight className="size-4" /> : null}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-6 text-sm leading-6">
                Change Advisory Board is a separate podcast at{" "}
                <Link
                  href={siteConfig.podcastUrl}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  thecabcall.com
                </Link>
                .
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
