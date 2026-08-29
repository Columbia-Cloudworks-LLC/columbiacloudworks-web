import Link from "next/link";
import {
  ArrowRight,
  DatabaseZap,
  FileScan,
  QrCode,
  ShieldCheck,
  Wrench,
} from "lucide-react";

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

const proofs = [
  {
    title: "Used in a real shop",
    description: "Used by 3-A Equipment for heavy equipment repair.",
  },
  {
    title: "Public product",
    description: "Open the product at equipqr.app.",
  },
  {
    title: "Independent repair stays independent",
    description:
      "Independent repair is supported. EquipQR will not hold shop records hostage.",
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
              <p className="section-eyebrow">Product studio</p>
              <h1 className="font-heading text-foreground mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                EquipQR, by Columbia Cloudworks
              </h1>
              <p className="text-primary mt-4 font-mono text-sm tracking-[0.28em] uppercase">
                {siteConfig.tagline}
              </p>
              <p className="text-muted-foreground mt-8 max-w-2xl text-lg leading-8 sm:text-xl">
                QR-first work orders for heavy equipment repair, rental, and
                service shops.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href={siteConfig.productUrl}
                  className={buttonVariants({ size: "lg" })}
                >
                  Open EquipQR
                </Link>
                <Link
                  href="/about"
                  className="text-foreground hover:text-primary inline-flex items-center gap-2 text-sm font-medium transition-colors"
                >
                  About the studio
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
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8">
            <Card>
              <CardHeader>
                <p className="section-eyebrow">Who it is for</p>
                <CardTitle className="text-2xl">
                  Heavy equipment repair, rental, and service shops.
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-base leading-7">
                  If the work lives on the machine and the invoice lives in
                  QuickBooks, this is the product.
                </p>
              </CardContent>
            </Card>

            <Card className="border-warning">
              <CardHeader>
                <p className="section-eyebrow text-warning">
                  Who it is not for
                </p>
                <CardTitle className="text-2xl">Not for every shop.</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-base leading-7">
                  Not an enterprise EAM. Not a staffed implementation agency.
                  Not custom software for hire. Shops that will not scan
                  equipment will not get value from EquipQR.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="border-border border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <header className="max-w-3xl">
              <p className="section-eyebrow">Proof</p>
              <h2 className="section-title mt-4">A few facts.</h2>
            </header>

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {proofs.map((proof) => (
                <Card key={proof.title}>
                  <CardHeader>
                    <ShieldCheck className="text-primary size-5" />
                    <CardTitle className="text-lg">{proof.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-6">
                      {proof.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="company">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl">
              <p className="section-eyebrow">Studio</p>
              <h2 className="section-title mt-4">The studio behind EquipQR.</h2>
              <p className="text-muted-foreground mt-6 text-base leading-7 sm:text-lg">
                {siteConfig.identitySentence} Based in Monmouth, Illinois.
                Questions:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-foreground decoration-border hover:text-primary underline transition-colors"
                >
                  {siteConfig.email}
                </a>
              </p>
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
