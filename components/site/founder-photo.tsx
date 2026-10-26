import Image from "next/image";

import { brandAssets } from "@/lib/site";
import { cn } from "@/lib/utils";

export function FounderPhoto({ className }: { className?: string }) {
  const headshot = brandAssets.founder.headshot;

  return (
    <Image
      src={headshot.path}
      alt={headshot.alt}
      width={headshot.width}
      height={headshot.height}
      sizes="16rem"
      className={cn("border-border aspect-square w-full border", className)}
    />
  );
}
