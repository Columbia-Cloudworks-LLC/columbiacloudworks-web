export const projects = [
  {
    path: "/projects/dammerung",
    name: "Project: Dammerung",
    description:
      "Find free browser tools for documents, design, audio and more. Compare browser support and see which tools can process files on your device.",
    origin: "https://project-dammerung.vercel.app",
    routes: [
      ["", "/index.html"],
      ["/about", "/about/index.html"],
      ["/assets/:file", "/assets/:file"],
      ["/dusk.svg", "/dusk.svg"],
      ["/horizon.svg", "/horizon.svg"],
    ],
  },
];
