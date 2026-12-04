"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { featured, works } from "@/data/works";
import { Cover } from "@/components/works/WorkCard";
import { kerned } from "@/lib/kerning";
import { CASCADE, ENTER, THRESHOLD } from "@/lib/motion";

/**
 * Every project at once, as a grid — the other answer to the switch at the foot of the screen (see
 * ViewSwitch). The deck shows three works one at a time; this is for a visitor who would rather
 * survey the lot.
 *
 * All seven, the featured three first and then the four the archive lists, so the grid is the
 * whole index and "Also built" has nothing left to add (WorkIndex drops it in this view). Each tile
 * is one link to its case page: the cover, then one small line — the name, and what it is.
 */
const ALL = [
  ...featured,
  ...works.filter((work) => work.tier === "secondary"),
];

/**
 * Only the tiles arrive. The PROJECTS word above them is the same word that was on screen a moment
 * ago — the grid is reached by switching from the deck, or by coming back to it from a case page —
 * so it stays put rather than performing its entrance a second time.
 *
 * The tiles get a lighter version of the house rise — a third of its travel — because seven of
 * them arriving at full travel reads as the grid assembling itself; they only need to settle in.
 */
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

export function WorkTiles() {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="gutter measure">
      <div className="projects-title">
        {/* Split for optical spacing — the C and the T close to 39 units unkerned, the
            tightest join in either display word. aria-label carries the real text. */}
        <h2 className="projects-word display" aria-label="Projects">
          {kerned("Projects").map(({ char, style }, i) => (
            <span key={i} style={style}>
              {char}
            </span>
          ))}
        </h2>
      </div>

      <motion.ul
        className="work-tiles"
        variants={reduce ? undefined : TILES}
        initial={reduce ? false : "hidden"}
        whileInView={reduce ? undefined : "visible"}
        viewport={{ once: true, margin: THRESHOLD }}
      >
        {ALL.map((work) => (
          <motion.li key={work.slug} variants={reduce ? undefined : TILE}>
            <Link href={`/works/${work.slug}`} className="work-tile">
              <div className="frame frame--wide">
                {/* Only ever rendered at ≥1024px, where a tile is a third of the measure: ~27vw,
                    and ~380px once the measure stops growing at 1440. At 90 rather than the
                    default 75, because these stills are interfaces — text and hard edges are
                    exactly what a lossy encoder smears first, and at tile size there is no
                    slack left to hide it in. */}
                <Cover
                  work={work}
                  sizes="(min-width: 1440px) 380px, 27vw"
                  quality={90}
                />
              </div>
              <p className="work-tile__line">
                <span className="work-tile__name">{work.title}</span>
                {work.gist}
              </p>
            </Link>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
