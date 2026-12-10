"use client";

import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useTransform,
  type MotionValue,
  type Variants,
} from "motion/react";

import { featured, upcoming, works, type FeaturedWork } from "@/data/works";
import { Cover } from "@/components/works/WorkCard";
import { WORD_IN } from "@/components/works/FeaturedStack";
import { kerned } from "@/lib/kerning";
import { CASCADE, ENTER } from "@/lib/motion";

/**
 * Every project at once, as a grid — the other answer to the switch at the foot of the screen (see
 * ViewSwitch). The deck shows three works one at a time; this is for a visitor who would rather
 * survey the lot.
 *
 * Every work: upcoming work first (see `upcoming` in data/works) — the newest thing, and the one
 * place it is introduced up front — then the featured three, then the rest in the archive's order.
 * So the grid is the whole index and "Also built" has nothing left to add (WorkIndex drops it in
 * this view). Each tile is one link to its case page: the cover, then one small line — the name,
 * and what it is. An upcoming tile takes an ink plate saying "Coming soon" and links nowhere.
 */
const SECONDARY = works.filter((work) => work.tier === "secondary");

/**
 * THE ARRIVAL. The PROJECTS word rides up out of its clipped edge on the section's approach — the
 * deck's own word, on the deck's own window (WORD_IN), so the two layouts introduce themselves the
 * same way. Scroll-driven rather than timed, which is what keeps it from replaying: a switch, or the
 * back arrow from a case page, lands the page past the window, where the word has already landed.
 *
 * The tiles follow on their own threshold, set deep enough that the word has landed before they
 * start (see TILES_AT). They get a lighter version of the house rise — a third of its travel —
 * because eight of them arriving at full travel reads as the grid assembling itself; they only
 * need to settle in.
 */
/* The tiles' threshold. The list starts roughly a title and a block step below the section's top,
   so at the shared -15% it entered while the word was still rising; at -35% the section's top is
   past WORD_IN's end (0.62) by the time the first tile moves. */
const TILES_AT = "0px 0px -35% 0px";
const TILES: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: CASCADE.delayChildren,
      staggerChildren: CASCADE.stagger,
    },
  },
};

const TILE: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: ENTER },
};

export function WorkTiles({
  approach,
}: {
  /** 0 → 1 as the section's top travels from the screen's foot to its head (WorkIndex owns it). */
  approach: MotionValue<number>;
}) {
  const reduce = useReducedMotion() ?? false;
  const wordY = useTransform(approach, WORD_IN, ["125%", "0%"]);

  return (
    <div className="gutter measure">
      <div className="projects-title">
        {/* Split for optical spacing — the C and the T close to 39 units unkerned, the
            tightest join in either display word. aria-label carries the real text. */}
        <h2 className="projects-word display" aria-label="Projects">
          {/* The deck's clip, with room for the J's descender. */}
          <span className="projects-word__clip">
            <motion.span
              className="projects-word__ride"
              style={reduce ? undefined : { y: wordY }}
            >
              {kerned("Projects").map(({ char, style }, i) => (
                <span key={i} style={style}>
                  {char}
                </span>
              ))}
            </motion.span>
          </span>
        </h2>
      </div>

      <motion.ul
        className="work-tiles"
        variants={reduce ? undefined : TILES}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "visible"}
        viewport={{ once: true, margin: TILES_AT }}
      >
        {upcoming.map((work) => (
          <motion.li key={work.title} variants={reduce ? undefined : TILE}>
            <div className="work-tile">
              <div className="frame frame--wide">
                <div className="plate">
                  <span className="plate__word" aria-hidden>
                    {work.title}
                  </span>
                  <span className="plate__caption">Coming soon</span>
                </div>
              </div>
              <p className="work-tile__line">
                <span className="work-tile__name">{work.title}</span>
                {work.gist}
              </p>
            </div>
          </motion.li>
        ))}
        {featured.map((work) => (
          <motion.li key={work.slug} variants={reduce ? undefined : TILE}>
            <WorkTile work={work} />
          </motion.li>
        ))}
        {SECONDARY.map((work) => (
          <motion.li key={work.slug} variants={reduce ? undefined : TILE}>
            <WorkTile work={work} />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}

/** One work's tile: a single link to its case page. */
function WorkTile({ work }: { work: FeaturedWork }) {
  return (
    <Link href={`/works/${work.slug}`} className="work-tile">
      <div className="frame frame--wide">
        {/* Only ever rendered at ≥1024px, where a tile is a third of the measure: ~27vw, and
            ~380px once the measure stops growing at 1440. At 90 rather than the default 75,
            because these stills are interfaces — text and hard edges are exactly what a lossy
            encoder smears first, and at tile size there is no slack left to hide it in. */}
        <Cover work={work} sizes="(min-width: 1440px) 380px, 27vw" quality={90} />
      </div>
      <p className="work-tile__line">
        <span className="work-tile__name">{work.title}</span>
        {work.gist}
      </p>
    </Link>
  );
}
