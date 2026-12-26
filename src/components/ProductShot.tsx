import Image from "next/image";
import type { CSSProperties } from "react";
import type { Screenshot } from "@/lib/screenshot";
import { Wash } from "./Wash";

/**
 * Both layers ask for the capture at its full width, so the enlarged one stays
 * sharp and the file is only fetched once.
 */
const SIZES = "1600px";

/** Past this many CSS pixels per captured pixel, an enlargement turns to mush. */
const MAX_SCALE = 0.8;

const layer = "overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:flex-none";

/**
 * A capture presented as a product shot: the window for context, and one region
 * of the same capture enlarged over it until it can be read. It sits on a wash
 * of the product's own colour that fades into the card.
 *
 * On wide screens the slot is as tall as the text beside it, so the two layers
 * stack and centre in it. Below that the slot has a fixed ratio and they pin to
 * its top and bottom.
 */
export function ProductShot({ shot }: { shot: Screenshot & Required<Pick<Screenshot, "cover">> }) {
  const { image, alt } = shot;
  const { tint, detail, zoom = 1 } = shot.cover;
  // A squarish tile would cover most of the window in a phone-sized slot.
  const tall = detail.w / detail.h < 1.3;

  return (
    <div
      className="absolute inset-0 lg:flex lg:flex-col lg:justify-center"
      style={{ "--window": `${150 * zoom}%`, "--tile": `${detail.w * MAX_SCALE}px` } as CSSProperties}
    >
      <Wash tint={tint} />

      <div
        className={`${layer} absolute top-9 left-[9%] w-(--window) rounded-[12px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.75)] ring-1 ring-white/15 group-hover/figure:-translate-x-1.5 group-hover/figure:-translate-y-1 lg:relative lg:top-auto lg:left-10`}
      >
        <Image src={image} alt={alt} placeholder="blur" sizes={SIZES} className="h-auto w-full" />
      </div>

      {/* Decorative: the capture above is already described in full. */}
      <div
        aria-hidden="true"
        className={`${layer} absolute bottom-4 left-[4%] w-[min(58%,var(--tile))] rounded-[14px] shadow-[0_30px_60px_-16px_rgb(0_0_0/0.9)] ring-1 ring-white/20 group-hover/figure:translate-x-1.5 group-hover/figure:-translate-y-1.5 lg:relative lg:bottom-auto lg:left-4 lg:-mt-[116px] lg:w-[min(80%,var(--tile))] ${tall ? "max-sm:hidden" : ""}`}
        style={{ aspectRatio: `${detail.w} / ${detail.h}` }}
      >
        <Image
          src={image}
          alt=""
          placeholder="blur"
          sizes={SIZES}
          className="absolute h-auto max-w-none"
          style={{
            width: `${(image.width / detail.w) * 100}%`,
            left: `${(-detail.x / detail.w) * 100}%`,
            top: `${(-detail.y / detail.h) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}
