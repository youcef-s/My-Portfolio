"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { DOMAINS, projects, type Domain, type Project } from "@/content/projects";
import { Figure } from "./Figure";
import { ChevronRightIcon } from "./icons";
import { Spotlight } from "./motion";
import { RepoLink } from "./RepoLink";
import { Reveal } from "./Reveal";

type Filter = Domain | "all";

const count = (filter: Filter) =>
  filter === "all" ? projects.length : projects.filter((project) => project.domains.includes(filter)).length;

/** Only offer a filter that actually has projects behind it. */
const filters = (["all", ...Object.keys(DOMAINS)] as Filter[])
  .map((key) => ({ key, label: key === "all" ? "All" : DOMAINS[key], total: count(key) }))
  .filter(({ total }) => total > 0);

/** The two featured cards, then two full rows of three. */
const INITIAL = 8;

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <Spotlight className="spotlight group flex h-full flex-col rounded-[28px] border border-rule bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-rule-2">
      <div className="p-2.5 pb-0">
        {/* Both kinds of figure share the diagrams' ratio, so rows line up. */}
        <Figure
          figure={project.figure}
          name={project.name}
          className="aspect-[320/176] rounded-[20px] [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-[1.03]"
          sizes={featured ? "(max-width: 640px) 100vw, 580px" : "(max-width: 640px) 100vw, 400px"}
        />
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-6 pt-5 ${featured ? "lg:px-7 lg:pb-7" : ""}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              className={`font-display leading-[1.1] font-bold tracking-[-0.035em] ${
                featured ? "text-[clamp(26px,2.8vw,36px)]" : "text-[25px]"
              }`}
            >
              {project.name}
            </h3>
            <p className="mt-2 font-mono text-[12px] leading-none text-ink-3">
              {project.tech.split(" · ").map((part, index) => (
                <span key={index}>
                  {index > 0 ? <span className="text-accent">{" · "}</span> : null}
                  {part}
                </span>
              ))}
            </p>
          </div>
          <RepoLink name={project.name} repo={project.repo} />
        </div>
        <p className="max-w-[64ch] text-[15.5px] leading-[1.6] text-ink-2">{project.blurb}</p>
      </div>
    </Spotlight>
  );
}

export function ProjectFilters() {
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  const firstExtra = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const matching = filter === "all" ? projects : projects.filter((p) => p.domains.includes(filter));
  // A filter is already a narrow list, so only the full one is cut short.
  const cut = filter === "all" && !expanded;
  const shown = cut ? Math.min(INITIAL, matching.length) : matching.length;

  function toggleAll() {
    // Committed at once, because both branches act on the new layout.
    flushSync(() => setExpanded(!expanded));
    if (expanded) {
      // The cards above just left; without this the reader lands sections away.
      toggle.current?.scrollIntoView({ block: "center", behavior: "instant" });
    } else {
      firstExtra.current?.focus({ preventScroll: true });
    }
  }

  return (
    <>
      <Reveal className="mb-[26px]">
        <div
          role="group"
          aria-label="Filter projects by domain"
          data-needs-js
          className="inline-flex flex-wrap gap-1 rounded-[26px] border border-rule bg-surface p-1.5"
        >
          {filters.map(({ key, label, total }) => {
            const selected = filter === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(key)}
                className={`inline-flex cursor-pointer items-baseline gap-1.5 rounded-full px-3 py-2 text-[14px] font-medium transition-all duration-300 sm:px-4 ${
                  selected ? "bg-lime text-on-lime shadow-[0_6px_24px_-8px_var(--lime)]" : "text-ink-2 hover:bg-bg-2 hover:text-ink"
                }`}
              >
                {label}
                <span className={`font-mono text-[11px] ${selected ? "text-on-lime/70" : "text-ink-3"}`}>{total}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <p aria-live="polite" className="sr-only">
        Showing {shown} of {projects.length} projects.
      </p>

      <div id="project-grid" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {matching.map((project, i) => {
          const featured = filter === "all" && Boolean(project.featured);
          const extra = filter === "all" && i >= INITIAL;
          return (
            <div
              key={project.name}
              ref={i === INITIAL ? firstExtra : undefined}
              tabIndex={extra ? -1 : undefined}
              // Stays in the markup while hidden, so it is there without JS.
              data-extra={extra || undefined}
              className={`rounded-[28px] ${featured ? "lg:col-span-3" : "lg:col-span-2"} ${
                extra ? (cut ? "hidden" : "animate-rise-in") : ""
              }`}
              style={extra ? { animationDelay: `${(i % 3) * 60}ms` } : undefined}
            >
              <Reveal as="article" className="h-full">
                <ProjectCard project={project} featured={featured} />
              </Reveal>
            </div>
          );
        })}
      </div>

      {filter === "all" && projects.length > INITIAL ? (
        <div data-needs-js className="mt-9 flex justify-center">
          <button
            ref={toggle}
            type="button"
            aria-expanded={expanded}
            aria-controls="project-grid"
            onClick={toggleAll}
            className="group inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border border-rule-2 bg-surface px-6 text-[15px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-bg"
          >
            {expanded ? "Show fewer" : `Show all ${projects.length} projects`}
            <ChevronRightIcon
              className={`size-4 transition-transform duration-300 ${expanded ? "-rotate-90" : "rotate-90"}`}
            />
          </button>
        </div>
      ) : null}
    </>
  );
}
