import Image from "next/image";
import type { Figure as FigureData } from "@/lib/screenshot";
import { DIAGRAMS } from "./diagrams";
import { Lightbox } from "./Lightbox";

/**
 * The visual attached to a role or a project, shown whole in its slot and
 * opening at full size. Screenshots are real captures; diagrams are drawn here
 * in the site's own tokens to explain work that has no interface. The title
 * names whichever it is, so nothing is called a screenshot that is not one.
 */
export function Figure({
  figure,
  name,
  sizes,
  className = "",
}: {
  figure: FigureData;
  /** The role or project the visual belongs to. */
  name: string;
  sizes: string;
  className?: string;
}) {
  if (figure.kind === "screenshot") {
    return (
      <Lightbox
        title={`${name} screenshot`}
        className={className}
        thumbnail={
          <Image
            src={figure.image}
            alt={figure.alt}
            placeholder="blur"
            sizes={sizes}
            className="size-full object-cover object-left-top"
          />
        }
        full={
          <Image
            src={figure.image}
            alt={figure.alt}
            placeholder="blur"
            sizes="92vw"
            className="h-auto max-h-[80svh] w-auto max-w-[min(92vw,1400px)]"
          />
        }
      />
    );
  }

  const Diagram = DIAGRAMS[figure.diagram];
  return (
    <Lightbox
      title={`${name} diagram`}
      className={className}
      thumbnail={
        <figure role="img" aria-label={figure.alt}>
          <Diagram />
        </figure>
      }
      full={
        <figure role="img" aria-label={figure.alt} className="w-[min(92vw,1100px,calc(80svh*320/176))]">
          <Diagram />
        </figure>
      }
    />
  );
}
