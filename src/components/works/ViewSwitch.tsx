"use client";

import { motion, useTransform, type MotionValue } from "motion/react";

import type { WorkView } from "@/lib/workView";

/**
 * THE SCROLL / GRID SWITCH. A small frosted pill floating at the bottom-centre of the screen while
 * the work is in view, with a dark box that slides under whichever layout is on.
 *
 * Floating rather than set beside PROJECTS: at display scale the word fills most of the measure
 * and leaves no room beside it — and a control that rides the screen stays in reach for the whole
 * pinned deck, which is several screens long.
 *
 * Its arrival rides the title's clock rather than taking a beat of its own. It fades in as the
 * PROJECTS word finishes landing (the deck's WORD_IN ends at 0.62 of the section's approach — the
 * same window, measured on the same edge), and out as the section's foot clears the screen, so it
 * is there exactly while there is work under it. Fully faded it is `visibility: hidden` as well,
 * which takes it out of the tab order and away from the pointer.
 *
 * Both clocks are measured by WorkIndex, which owns the section: a `useScroll` aimed at a parent's
 * ref runs its effect before that ref is attached, and falls back to tracking the whole page.
 */
const SHOW: [number, number] = [0.62, 0.7];
const HIDE: [number, number] = [0, 0.08];

const OPTIONS: { value: WorkView; label: string }[] = [
  { value: "scroll", label: "Scroll" },
  { value: "grid", label: "Grid" },
];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

export function ViewSwitch({
  approach,
  leaving,
  view,
  onChange,
}: {
  /** 0 → 1 as the section's top travels from the screen's foot to its head. */
  approach: MotionValue<number>;
  /** 0 → 1 as the section's foot travels from the screen's foot to its head. */
  leaving: MotionValue<number>;
  view: WorkView;
  onChange: (next: WorkView) => void;
}) {
  const opacity = useTransform([approach, leaving], ([arrive, depart]: number[]) =>
    Math.min(
      clamp01((arrive - SHOW[0]) / (SHOW[1] - SHOW[0])),
      1 - clamp01((depart - HIDE[0]) / (HIDE[1] - HIDE[0])),
    ),
  );
  const visibility = useTransform(opacity, (value) =>
    value > 0 ? "visible" : "hidden",
  );

  return (
    // A pair of toggle buttons in a labelled group — the shape the case page's media picker already
    // uses — rather than one switch, because each option is a named layout and both names should
    // be readable at once. `data-view` drives the slider, so its position is pure CSS.
    <motion.div
      className="work-view"
      role="group"
      aria-label="Project layout"
      data-view={view}
      style={{ opacity, visibility }}
    >
      <span className="work-view__slider" aria-hidden />
      {OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className="work-view__option"
          aria-pressed={view === value}
          onClick={() => onChange(value)}
        >
          {label}
        </button>
      ))}
    </motion.div>
  );
}
