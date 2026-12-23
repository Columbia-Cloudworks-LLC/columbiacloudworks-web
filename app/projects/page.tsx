import { ArrowUpRight } from "lucide-react";

import { projects } from "@/lib/projects";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Projects · Columbia Cloudworks",
  description: "Explore tools and projects from Columbia Cloudworks.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <section className="mx-auto w-full max-w-6xl px-4 py-18 sm:px-6 sm:py-20 lg:px-8">
        <p className="section-eyebrow">Columbia Cloudworks</p>
        <h1 className="font-heading mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
          Projects
        </h1>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.path}>
              <a
                href={project.path}
                className="group border-border bg-card hover:border-primary block h-full rounded-2xl border p-7 transition-colors"
              >
                <h2 className="font-heading flex items-center justify-between gap-4 text-2xl font-semibold">
                  {project.name}
                  <ArrowUpRight aria-hidden className="text-primary shrink-0" />
                </h2>
                <p className="text-muted-foreground mt-4 leading-7">
                  {project.description}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
