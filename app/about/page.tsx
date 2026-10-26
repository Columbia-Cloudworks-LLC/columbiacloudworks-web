import Link from "next/link";
import { ArrowUpRight, Hammer, Shield } from "lucide-react";

import { FounderPhoto } from "@/components/site/founder-photo";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createPageMetadata, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "About · Columbia Cloudworks · EquipQR",
  description:
    "Columbia Cloudworks LLC is Nicholas King, 15+ years in enterprise infrastructure automation at IBM and Kyndryl, building EquipQR in Monmouth, Illinois.",
  path: "/about",
});

type ExternalLink = {
  href: string;
  label: string;
  target?: "_blank";
  rel?: string;
};

const career = [
  {
    company: "Kyndryl",
    role: "Lead Systems Administrator",
    years: "2021 – present",
  },
  {
    company: "IBM",
    role: "Windows Administration & Automation",
    years: "2011 – 2021",
  },
] as const;

const outcomes = [
  "Cut manual operations by 60%+ through automation for IBM's transportation and aerospace clients.",
  "Coordinated repeatable patching cycles for an estate of more than 2,000 Windows servers.",
  "Built forest health reporting across 80+ domain controllers at Kyndryl, taking per-server validation from 10+ minutes to seconds.",
] as const;

const stance = [
  "Independent repair is a feature.",
  "Shop records belong to the shop.",
  "Columbia Cloudworks will not hold shop data hostage.",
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
    label: "Source code",
    target: "_blank",
    rel: "noopener noreferrer nofollow",
  },
  {
    href: siteConfig.changelogUrl,
    label: "Changelog",
    target: "_blank",
    rel: "noopener noreferrer nofollow",
  },
  {
    href: siteConfig.statusUrl,
    label: "Status",
    target: "_blank",
    rel: "noopener noreferrer nofollow",
  },
];

const textLink =
  "text-foreground decoration-border hover:text-primary underline transition-colors";

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="border-border border-b">
        <div className="mx-auto w-full max-w-6xl px-4 py-18 sm:px-6 sm:py-20 lg:px-8">
          <p className="section-eyebrow">About</p>
          <h1 className="font-heading mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            One person. One product. Built for the shop floor.
          </h1>
          <p className="text-muted-foreground mt-6 max-w-3xl text-lg leading-8">
            {siteConfig.identitySentence} Based in {siteConfig.location}.
          </p>
          <p className="text-muted-foreground mt-4 max-w-3xl text-base leading-7">
            No custom builds, contract staffing, or IT support work. The company
            builds one thing: EquipQR.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={siteConfig.productUrl} className={buttonVariants()}>
              Open EquipQR
            </Link>
            <Link
              href={siteConfig.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              Book a 15-minute walkthrough
            </Link>
          </div>
        </div>
      </section>

      <section className="border-border border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:px-8">
          <FounderPhoto className="max-w-64" />
          <div className="max-w-3xl">
            <p className="section-eyebrow">Founder</p>
            <h2 className="section-title mt-4">{siteConfig.founder.name}</h2>
            <p className="text-muted-foreground mt-6 text-base leading-7 sm:text-lg">
              {siteConfig.founder.shortName} has spent{" "}
              {siteConfig.founder.yearsOfExperience} years running and
              automating enterprise infrastructure at IBM and Kyndryl. EquipQR
              puts that kind of automation in the hands of small heavy equipment
              shops that enterprise vendors don&apos;t build for.
            </p>

            <h3 className="font-heading text-foreground mt-10 text-lg font-semibold">
              Career
            </h3>
            <ul className="mt-4 space-y-3">
              {career.map((job) => (
                <li
                  key={job.company}
                  className="text-muted-foreground text-base leading-7"
                >
                  <span className="text-foreground font-medium">
                    {job.company}
                  </span>
                  , {job.role}{" "}
                  <span className="font-mono text-sm">({job.years})</span>
                </li>
              ))}
            </ul>

            <h3 className="font-heading text-foreground mt-10 text-lg font-semibold">
              Selected outcomes
            </h3>
            <ul className="text-muted-foreground mt-4 list-disc space-y-2 pl-5 text-base leading-7">
              {outcomes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="text-muted-foreground mt-10 text-base leading-7">
              [FILL: Nick&apos;s role on Change Advisory Board] on{" "}
              <Link href={siteConfig.podcastUrl} className={textLink}>
                Change Advisory Board
              </Link>
              , a podcast about [FILL: topic]. [FILL: one sentence on why it
              matters to a shop owner, or delete this paragraph.]
            </p>

            <p className="text-muted-foreground mt-6 text-base leading-7">
              <Link
                href={siteConfig.founder.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                LinkedIn
              </Link>{" "}
              ·{" "}
              <a href={`mailto:${siteConfig.email}`} className={textLink}>
                {siteConfig.email}
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="border-border border-b">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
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

          <Card>
            <CardHeader>
              <Hammer className="text-primary size-5" />
              <CardTitle>Check the work</CardTitle>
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
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
