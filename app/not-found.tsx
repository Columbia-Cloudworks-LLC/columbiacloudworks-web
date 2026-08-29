import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <main id="main-content" className="flex items-center">
      <section className="mx-auto w-full max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="section-eyebrow">404</p>
        <h1 className="font-heading mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          That page is not here.
        </h1>
        <p className="text-muted-foreground mx-auto mt-6 max-w-2xl text-lg leading-8">
          Columbia Cloudworks has a small public site on purpose. Head back
          home, or go straight to EquipQR.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/" className={buttonVariants()}>
            Go home
          </Link>
          <Link
            href={siteConfig.productUrl}
            className={buttonVariants({ variant: "outline" })}
          >
            Open EquipQR
          </Link>
        </div>
      </section>
    </main>
  );
}
