import type { NextConfig } from "next";

import { projects } from "./lib/projects";

const nextConfig: NextConfig = {
  agentRules: false,
  async rewrites() {
    return projects.flatMap(({ path, origin, routes }) =>
      routes.map(([suffix, target]) => ({
        source: path + suffix,
        destination: origin + target,
      })),
    );
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), geolocation=(), microphone=()",
          },
        ],
      },
      {
        source: "/projects/dammerung/:path*",
        headers: [{ key: "Referrer-Policy", value: "no-referrer" }],
      },
    ];
  },
};

export default nextConfig;
