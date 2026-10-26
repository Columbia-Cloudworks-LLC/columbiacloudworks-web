import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code,
  DatabaseZap,
  Download,
  FileScan,
  LifeBuoy,
  QrCode,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { FounderPhoto } from "@/components/site/founder-photo";
import { HeroMark } from "@/components/site/hero-mark";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  createPageMetadata,
  getOrganizationJsonLd,
  siteConfig,
} from "@/lib/site";

export const metadata = createPageMetadata({
  title: siteConfig.homeTitle,
  description: siteConfig.homeDescription,
  path: "/",
});

const beats = [
  {
    icon: QrCode,
    title: "Scan the machine, not a folder.",
    description:
      "The record starts at the asset, where the work actually happens.",
  },
  {
    icon: FileScan,
    title: "Work orders that do not get lost between the bay and the office.",
    description: "The same job follows the machine from intake to closeout.",
  },
  {
    icon: Wrench,
    title: "Service history and PM checklists live on the asset.",
    description:
      "Technicians can pull up what matters without digging through paper.",
  },
  {
    icon: DatabaseZap,
    title: "Draft the invoice in QuickBooks instead of retyping it at night.",
    description: "EquipQR carries the job record into the QuickBooks draft.",
  },
] as const;

const fit = [
  "You repair, rent, or service heavy equipment.",
  "Your invoices end up in QuickBooks.",
  "Your techs will scan a QR code on the machine to open the job.",
] as const;

const founderOutcomes = [
  "At IBM: cut manual operations by 60%+ through automation for transportation and aerospace clients.",
  "At IBM: coordinated patching for an estate of more than 2,000 Windows servers.",
  "At Kyndryl: built health reporting across 80+ domain controllers, taking per-server validation from 10+ minutes to seconds.",
] as const;

const continuity = [
  {
    icon: Code,
    title: "The code is public.",
    description:
      "EquipQR's source is on GitHub. Anyone can read exactly what it does with shop data.",
    href: siteConfig.githubRepoUrl,
    linkLabel: "View the source",
  },
  {
    icon: Download,
    title: "Your data exports.",
    description: "Export your records any time as [FILL: export formats].",
  },
  {
    icon: ShieldCheck,
    title: "The records are yours.",
    description:
      "Shop records belong to the shop. Columbia Cloudworks will not hold shop data hostage.",
  },
  {
    icon: LifeBuoy,
    title: "If the company shuts down.",
    description:
      "[FILL: shutdown commitment, e.g., notice period, export window, what happens to the source code]",
  },
] as const;

export default function Home() {
  const organizationJsonLd = getOrganizationJsonLd();

  return (
    <>
      <main id="main-content">
        <section className="border-border border-b">
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,24rem)] lg:items-center lg:px-8 lg:py-28">
            <div>
              <p className="section-eyebrow">{siteConfig.location}</p>
              <h1 className="font-heading text-foreground mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                EquipQR, by Columbia Cloudworks
              </h1>
              <p className="text-primary mt-6 max-w-2xl text-xl font-medium sm:text-2xl">
                {siteConfig.tagline}
              </p>
              <p className="text-muted-foreground mt-6 max-w-2xl text-lg leading-8">
                QR-first work orders for heavy equipment repair, rental, and
                service shops. Built by {siteConfig.founder.name}, who has spent{" "}
                {siteConfig.founder.yearsOfExperience} years running and
                automating enterprise infrastructure at IBM and Kyndryl.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href={siteConfig.productUrl}
                  className={buttonVariants({ size: "lg" })}
                >
                  Open EquipQR
                </Link>
                <Link
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "lg", variant: "outline" })}
                >
                  Book a 15-minute walkthrough
                </Link>
                <Link
                  href="#founder"
                  className="text-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
                >
                  Meet the founder
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <HeroMark />
          </div>
        </section>

        <section className="border-border border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <header className="max-w-3xl">
              <p className="section-eyebrow">What it is</p>
              <h2 className="section-title mt-4">
                Built for the bay, not the binder.
              </h2>
            </header>

            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {beats.map((beat) => {
                const Icon = beat.icon;

                return (
                  <Card key={beat.title} className="h-full">
                    <CardHeader>
                      <Icon className="text-primary size-5" />
                      <CardTitle className="text-lg">{beat.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-6">
                        {beat.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-border border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <Card>
              <CardHeader>
                <p className="section-eyebrow">Who it fits</p>
                <CardTitle className="text-2xl">Best fit if:</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {fit.map((item) => (
                    <li
                      key={item}
                      className="text-muted-foreground flex gap-3 text-base leading-7"
                    >
                      <CheckCircle2 className="text-primary mt-1 size-5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground text-sm leading-6">
                  Looking for an enterprise EAM with a staffed implementation
                  team? EquipQR is a different kind of product.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="founder" className="border-border border-b">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:px-8">
            <FounderPhoto className="max-w-64" />
            <div className="max-w-3xl">
              <p className="section-eyebrow">Who builds it</p>
              <h2 className="section-title mt-4">
                {siteConfig.founder.name}, founder.
              </h2>
              <p className="text-muted-foreground mt-6 text-base leading-7 sm:text-lg">
                {siteConfig.founder.shortName} has spent{" "}
                {siteConfig.founder.yearsOfExperience} years running and
                automating enterprise infrastructure at IBM and Kyndryl. EquipQR
                puts that kind of automation in the hands of small shops that
                enterprise vendors don&apos;t build for.
              </p>
              <ul className="text-muted-foreground mt-6 list-disc space-y-2 pl-5 text-base leading-7">
                {founderOutcomes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium">
                <Link
                  href={siteConfig.founder.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground hover:text-primary inline-flex items-center gap-2 transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="size-4" />
                </Link>
                <Link
                  href="/about"
                  className="text-foreground hover:text-primary inline-flex items-center gap-2 transition-colors"
                >
                  More about {siteConfig.founder.shortName}
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="border-border border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <header className="max-w-3xl">
              <p className="section-eyebrow">Proof</p>
              <h2 className="section-title mt-4">
                Used in a real shop. Run in public.
              </h2>
            </header>

            <div className="mt-10 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">3-A Equipment</CardTitle>
                  <CardDescription className="text-sm leading-6">
                    Uses EquipQR for heavy equipment repair.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <blockquote className="border-primary text-foreground border-l-2 pl-4 text-base leading-7">
                    &ldquo;[FILL: quote from 3-A Equipment]&rdquo;
                    <footer className="text-muted-foreground mt-2 text-sm">
                      [FILL: name], [FILL: role], 3-A Equipment
                    </footer>
                  </blockquote>
                  <p className="text-foreground text-base font-medium">
                    [FILL: before/after metric]
                  </p>
                  <p className="text-muted-foreground text-sm leading-6">
                    [FILL: one-sentence disclosure of any personal or family
                    connection to 3-A Equipment, or delete this line]
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Runs in public</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-6">
                    Every EquipQR release is logged, version by version, in a
                    public changelog. Uptime is posted on a public status page.
                  </p>
                  <div className="flex flex-wrap gap-6">
                    <Link
                      href={siteConfig.changelogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    >
                      Changelog
                      <ArrowUpRight className="size-4" />
                    </Link>
                    <Link
                      href={siteConfig.statusUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    >
                      Status
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-border border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <header className="max-w-3xl">
              <p className="section-eyebrow">The obvious question</p>
              <h2 className="section-title mt-4">
                What if it&apos;s just one guy?
              </h2>
              <p className="text-muted-foreground mt-6 text-base leading-7 sm:text-lg">
                Fair question. Here is what your shop keeps no matter what
                happens to Columbia Cloudworks.
              </p>
            </header>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {continuity.map((item) => {
                const Icon = item.icon;

                return (
                  <Card key={item.title}>
                    <CardHeader>
                      <Icon className="text-primary size-5" />
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground text-sm leading-6">
                        {item.description}
                      </p>
                      {"href" in item ? (
                        <Link
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
                        >
                          {item.linkLabel}
                          <ArrowUpRight className="size-4" />
                        </Link>
                      ) : null}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="section-eyebrow">Contact</p>
              <h2 className="section-title mt-4">
                Want a walkthrough? Book 15 minutes.
              </h2>
              <p className="text-muted-foreground mt-6 text-base leading-7 sm:text-lg">
                See EquipQR running and ask whatever you want. Prefer email?{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-foreground decoration-border hover:text-primary underline transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
              <div className="mt-8">
                <Link
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "lg" })}
                >
                  Book 15 minutes
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
    </>
  );
}
