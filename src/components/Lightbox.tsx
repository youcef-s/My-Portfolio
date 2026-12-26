"use client";

import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, ExpandIcon } from "./icons";

/**
 * Makes a figure open at full size. The thumbnail is always visible, so without
 * JS nothing is hidden; the control simply lies over it.
 *
 * A native `<dialog>` brings the focus trap, Escape and focus return with it.
 * It is portalled to the body so the hover styles of the card it came from do
 * not reach inside.
 */
export function Lightbox({
  title,
  thumbnail,
  full,
  className = "",
}: {
  /** What is being enlarged, e.g. "webserv diagram". */
  title: string;
  thumbnail: ReactNode;
  /** Only rendered while open, so the large image is not fetched up front. */
  full: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`group/figure relative overflow-hidden ${className}`}>
      {thumbnail}

      <button
        type="button"
        aria-label={`Enlarge ${title}`}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="absolute inset-0 cursor-zoom-in rounded-[inherit] focus-visible:-outline-offset-4"
      >
        <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-full border border-white/15 bg-bg/80 text-ink backdrop-blur-md transition-[opacity,background-color,color] duration-300 group-hover/figure:bg-lime group-hover/figure:text-on-lime pointer-fine:opacity-0 pointer-fine:group-hover/figure:opacity-100 pointer-fine:group-focus-within/figure:opacity-100">
          <ExpandIcon className="size-3.5" />
        </span>
      </button>

      {open
        ? createPortal(
            <dialog
              ref={(el) => {
                if (el && !el.open) el.showModal();
              }}
              aria-label={title}
              onClose={() => setOpen(false)}
              // The dialog itself is only hit outside its content, on the backdrop.
              onClick={(event) => {
                if (event.target === event.currentTarget) event.currentTarget.close();
              }}
              className="lightbox m-auto max-h-none max-w-none bg-transparent p-0 text-ink"
            >
              <div className="overflow-hidden rounded-[20px] border border-rule-2 bg-surface">
                {full}
                <div className="flex items-center justify-between gap-4 border-t border-rule py-2 pr-2 pl-5">
                  <p className="text-[14px] font-medium text-ink-2">
                    {title}
                  </p>
                  <form method="dialog">
                    <button
                      type="submit"
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-rule-2 px-4 text-[13.5px] font-medium transition-colors hover:border-lime hover:bg-lime hover:text-on-lime"
                    >
                      <CloseIcon className="size-3.5" />
                      Close
                    </button>
                  </form>
                </div>
              </div>
            </dialog>,
            document.body,
          )
        : null}
    </div>
  );
}
