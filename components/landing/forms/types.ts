import type { ReactNode } from "react";
import type { LandingSection } from "../SectionIndex";

/**
 * A subject's own drawings for the shared landing frame. Everything here is
 * rendered on the server; layout lives in the subject's stylesheet beside it.
 */
export type LandingForm = {
  /** Sits in the hero after the text and the cover: a diagram, a record, a primary source. */
  hero?: ReactNode;
  /** Drawn inside the learning-spine block, before its list. */
  spine?: ReactNode;
  /** A mark at the start of each section entry. Decorative: the label names the section. */
  sectionMark?: (section: LandingSection, index: number) => ReactNode;
};
