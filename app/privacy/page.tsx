import Link from "next/link";

import { SpeedPreference } from "@/components/site/page-speed";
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
                Vercel hosts this site and logs requests for security. We use{" "}
                <a
                  className="underline"
                  href="https://vercel.com/docs/speed-insights/privacy-policy"
                >
                  Vercel Speed Insights
                </a>{" "}
                to measure page loading and responsiveness on our marketing
                pages. Reports include timing, page path, browser and device
                information. We exclude query strings, fragments and embedded
                project pages.
              </p>
              <p>
                You can turn off future performance reports below. We store your
                opt-out in this browser. Clearing site data resets the choice.
              </p>
              <SpeedPreference />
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
