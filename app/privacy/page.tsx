import Link from "next/link";

import { createPageMetadata, siteConfig } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Privacy · Columbia Cloudworks · EquipQR",
  description:
    "Privacy information for the Columbia Cloudworks marketing site only.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main-content">
      <section>
        <div className="mx-auto w-full max-w-4xl px-4 py-18 sm:px-6 sm:py-20 lg:px-8">
          <p className="section-eyebrow">Privacy</p>
          <h1 className="font-heading mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Privacy for this marketing site
          </h1>

          <div className="text-muted-foreground mt-10 space-y-8 text-base leading-7">
            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                Static site
              </h2>
              <p>This site is static. It does not require an account.</p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                Data collection
              </h2>
              <p>
                For v1, Columbia Cloudworks collects nothing beyond what the
                host, Vercel, logs to serve the site securely. If analytics are
                added later, this page will name the tool and explain how to opt
                out.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                Product privacy
              </h2>
              <p>
                EquipQR product privacy lives on the product domain:{" "}
                <Link
                  href={siteConfig.productPrivacyUrl}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {siteConfig.productPrivacyUrl}
                </Link>
                .
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-heading text-foreground text-2xl font-semibold">
                Contact
              </h2>
              <p>
                Questions about this page can go to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-foreground decoration-border hover:text-primary underline transition-colors"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
