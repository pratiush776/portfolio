"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { featured, upcoming, works, type FeaturedWork } from "@/data/works";
import { Cover } from "@/components/works/WorkCard";
import { kerned } from "@/lib/kerning";
import { CASCADE, ENTER, THRESHOLD } from "@/lib/motion";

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
 * Only the tiles arrive. The PROJECTS word above them stays put rather than performing an entrance
 * of its own.
 *
 * The tiles get a lighter version of the house rise — a third of its travel — because eight of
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
