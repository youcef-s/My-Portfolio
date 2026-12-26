import type { StaticImageData } from "next/image";
import type { AnswerReview } from "@/components/AnswerReview";
import type { DiagramName } from "@/components/diagrams";

/**
 * A capture of something that was built, cleaned up where needed.
 */
export type Screenshot = {
  kind: "screenshot";
  image: StaticImageData;
  /** Describes what the capture shows, for readers who cannot see it. */
  alt: string;
  /** Presents the capture as a product shot rather than filling its slot with it. */
  cover?: {
    /** The product's own colour, washed over the background. */
    tint: string;
    /** The region to enlarge, in the capture's own pixels. */
    detail: { x: number; y: number; w: number; h: number };
    /** Enlarges the whole window too, for a capture that is wide and low. */
    zoom?: number;
  };
};

/** A drawing that explains work with no interface to capture. */
export type DiagramFigure = {
  kind: "diagram";
  diagram: DiagramName;
  /** Describes what the drawing conveys, for readers who cannot see it. */
  alt: string;
};

/** One worked example of a review task, for a role whose output was judgement. */
export type ReviewFigure = {
  kind: "review";
  review: AnswerReview;
  /** Describes the example, for readers who cannot see it. */
  alt: string;
};

export type Figure = Screenshot | DiagramFigure | ReviewFigure;
