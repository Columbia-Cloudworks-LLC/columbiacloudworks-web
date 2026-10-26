import { siteConfig } from "@/lib/site";

import { renderShareImage } from "./opengraph-image";

export const alt = `${siteConfig.productName}, by ${siteConfig.brandName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function TwitterImage() {
  return renderShareImage();
}
