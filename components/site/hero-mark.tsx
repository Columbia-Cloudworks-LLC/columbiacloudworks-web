import Image from "next/image";

import { brandAssets } from "@/lib/site";

export function HeroMark() {
  const heroLockup = brandAssets.equipQr.heroLockupOnDark;

  return (
    <div className="border-border bg-card relative isolate mx-auto flex w-full max-w-[24rem] items-center justify-center overflow-hidden border px-6 py-8 sm:px-8 sm:py-10">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] opacity-40" />
      <div className="border-border/80 absolute inset-5 border" />
      <div className="border-primary absolute top-5 left-5 h-14 w-14 border-t-4 border-l-4" />
      <div className="border-primary absolute right-5 bottom-5 h-14 w-14 border-r-4 border-b-4" />
      <div className="bg-warning absolute bottom-5 left-5 h-8 w-8" />
      <Image
        src={heroLockup.path}
        alt={heroLockup.alt}
        width={heroLockup.width}
        height={heroLockup.height}
        sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, calc(100vw - 5rem)"
        className="relative h-auto w-full max-w-[20rem] object-contain"
        priority
      />
    </div>
  );
}
