import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = `${siteConfig.productName}, by ${siteConfig.brandName}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Shared by opengraph-image and twitter-image so both cards stay identical.
export async function renderShareImage() {
  const logo = await readFile(
    join(
      process.cwd(),
      "public/brand/logos/Columbia-Cloudworks-Logo-Medium.png",
    ),
  );
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundColor: "#0a0a0a",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
      <img src={logoSrc} width={630} height={630} alt="" />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
          padding: "0 56px",
          borderLeft: "8px solid #a78bff",
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#a1a1aa",
          }}
        >
          {siteConfig.location}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.1,
            color: "#fafafa",
          }}
        >
          {`${siteConfig.productName}, by ${siteConfig.brandName}`}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            lineHeight: 1.35,
            color: "#a78bff",
          }}
        >
          {siteConfig.tagline}
        </div>
      </div>
    </div>,
    size,
  );
}

export default function OpengraphImage() {
  return renderShareImage();
}
