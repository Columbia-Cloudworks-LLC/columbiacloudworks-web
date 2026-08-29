import Link from "next/link";

import { createPageMetadata, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Terms · Columbia Cloudworks · EquipQR",
  description: "Terms for the Columbia Cloudworks marketing site only.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main id="main-content">
      <section>
        <div className="mx-auto w-full max-w-4xl px-4 py-18 sm:px-6 sm:py-20 lg:px-8">
          <p className="section-eyebrow">Terms</p>
          <h1 className="font-heading mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Terms for this marketing site
          </h1>

          <div className="text-muted-foreground mt-10 space-y-8 text-base leading-7">
            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                As-is
              </h2>
              <p>
                This site is provided as-is by {siteConfig.companyName},
                {` ${siteConfig.location}.`}
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                Product terms
              </h2>
              <p>
                EquipQR product terms, if any, live on the product domain. Start
                at{" "}
                <Link
                  href={siteConfig.productUrl}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {siteConfig.productUrl}
                </Link>
                .
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                Trademarks
              </h2>
              <p>
                EquipQR™ and Columbia Cloudworks are trademarks of Columbia
                Cloudworks LLC.
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
