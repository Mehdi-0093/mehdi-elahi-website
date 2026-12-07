import * as React from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Section } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  limit?: number;
  action?: React.ReactNode;
}

export function Projects({ limit, action }: ProjectsProps) {
  const items = limit ? projects.slice(0, limit) : projects;

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={limit ? "Featured Systems" : "Selected Projects"}
      intro={
        limit
          ? "Hardware security and latency-critical edge-AI systems built and validated on silicon."
          : undefined
      }
      action={action}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 60} className="h-full">
            <article className="group relative flex h-full flex-col rounded-lg border border-[var(--border)] bg-white p-6 transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--bg)]">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--muted)]">
                  {project.venue ? `${project.venue} · ` : ""}
                  {project.year}
                </span>
                {project.status ? (
                  <span
                    className={cn(
                      "rounded px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.05em]",
                      project.status === "Published" ||
                      project.status === "Deployed" ||
                      project.status === "Open-Source"
                        ? "bg-[#e8f8f0] text-[#0f766e]"
                        : "bg-[var(--badge-bg)] text-[var(--navy)]"
                    )}
                  >
                    {project.status}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-3 font-sans text-[20px] font-semibold leading-snug text-[var(--ink)]">
                {project.name}
              </h3>

              <p className="mt-1 text-[13px] font-medium text-[var(--navy)]">
                {project.tagline}
              </p>

              <p className="mt-3 text-[14px] leading-[1.65] text-[#475569]">
                {project.description}
              </p>

              {project.metrics ? (
                <div className="mt-4 flex gap-6 border-y border-[var(--border)] py-3">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-serif text-[20px] font-semibold leading-none text-[var(--navy)]">
                        {m.value}
                      </div>
                      <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.06em] text-[var(--muted)]">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-auto pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border)] bg-[var(--surface-soft)] px-2 py-0.5 font-mono text-[11px] text-[#334155]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.link ? (
                  <div className="mt-4">
                    {project.link.href.startsWith("/") ? (
                      <Link
                        href={project.link.href}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[var(--link)] underline-offset-4 hover:underline after:absolute after:inset-0"
                      >
                        {project.link.label}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </Link>
                    ) : (
                      <a
                        href={project.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[var(--link)] underline-offset-4 hover:underline"
                      >
                        {project.link.label === "GitHub" ? "View on GitHub" : "Read paper"}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
