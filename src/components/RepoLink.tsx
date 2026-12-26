"use client";

import { useEffect, useRef, useState } from "react";
import { GitHubIcon } from "./icons";

const shape =
  "group/repo relative grid size-9 flex-none place-items-center rounded-full border transition-colors duration-300 before:absolute before:-inset-1";

const tip =
  "pointer-events-none absolute right-0 bottom-[calc(100%+8px)] rounded-full border border-rule-2 bg-bg px-3 py-1 text-[12.5px] leading-[1.5] font-medium whitespace-nowrap text-ink shadow-[0_10px_30px_-10px_rgb(0_0_0/0.9)] transition-[opacity,translate] duration-200 group-hover/repo:translate-y-0 group-hover/repo:opacity-100 group-focus-visible/repo:translate-y-0 group-focus-visible/repo:opacity-100";

/**
 * Every project carries the GitHub mark, so the cards line up and nobody has to
 * wonder whether a missing icon is an oversight. When there is no public
 * repository the mark is struck through and says so on hover, focus or tap.
 */
export function RepoLink({ name, repo }: { name: string; repo?: string }) {
  const [tapped, setTapped] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  if (repo) {
    return (
      <a
        href={repo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${name} on GitHub`}
        className={`${shape} border-rule-2 text-ink hover:border-lime hover:bg-lime hover:text-on-lime`}
      >
        <GitHubIcon className="size-4" />
        <span aria-hidden="true" className={`${tip} translate-y-1 opacity-0`}>
          View code
        </span>
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={`${name}: repository unavailable`}
      // Touch has no hover, so a tap holds the label up long enough to read.
      onClick={() => {
        setTapped(true);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setTapped(false), 2000);
      }}
      className={`${shape} cursor-not-allowed border-dashed border-rule-2 text-ink-3`}
    >
      <GitHubIcon className="size-4 opacity-55" />
      <svg viewBox="0 0 36 36" aria-hidden="true" className="absolute inset-0 size-full">
        <path d="M11 25 25 11" stroke="var(--surface)" strokeWidth="4.5" />
        <path d="M11 25 25 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span aria-hidden="true" className={`${tip} ${tapped ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}>
        Unavailable
      </span>
    </button>
  );
}
