"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { motion, useReducedMotion, useScroll } from "motion/react";

import { archive, featured } from "@/data/works";
import { ArrowUpRight } from "@/components/icons";
import { kerned } from "@/lib/kerning";
import { Cover, WorkCopy } from "@/components/works/WorkCard";
import { FeaturedStack } from "@/components/works/FeaturedStack";
import { ViewSwitch } from "@/components/works/ViewSwitch";
import { WorkTiles } from "@/components/works/WorkTiles";
import { rememberHomeScroll } from "@/lib/homeScroll";
import {
  STAGGER,
  THRESHOLD,
  reveal,
  rise,
  useIsoLayoutEffect,
} from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { setWorkView, useWorkView, type WorkView } from "@/lib/workView";

/**
 * The work. Three primary builds, then the archive: secondary case works (which link in to their
 * own case page) above the smaller external-only pieces, as text rows.
 *
 * The primary three get one of two treatments. On a desktop viewport they are a pinned deck
 * (see FeaturedStack) — the one scroll-scrubbed thing on the site. Anywhere narrower, and under
 * `prefers-reduced-motion`, they stay the flat two-up spread below: each whole cell links to its
 * case page, sides alternating row to row. Both read from the same `Cover` and `WorkCopy`, so
 * neither can quietly drift from the other.
 *
 * On a desktop viewport the work opens as a grid of every project at once (see WorkTiles), which
 * takes the archive into itself; a switch floating at the foot of the screen (see ViewSwitch)
 * offers the deck instead. Narrower than that there is no deck to choose against, so there is no
 * switch, and the flat spread is the layout whatever was chosen on a wider screen.
 */
export function WorkIndex() {
  const reduce = useReducedMotion() ?? false;
  // False on the server and until hydration, so the flat spread is what ships and what renders
  // first. The hero, My Past and the statement precede it, so the responsive upgrade still
  // completes before the pinned stage enters the viewport.
  const wide = useMediaQuery("(min-width: 1024px)");
  const view = useWorkView();
  const grid = wide && view === "grid";
  const stacked = wide && !reduce && !grid;
  const enter = reduce ? {} : reveal();

  const section = useRef<HTMLElement>(null);
  const lenis = useLenis();

  // The switch's two clocks (see ViewSwitch), measured here because this is the component that owns
  // the section's ref.
  const { scrollYProgress: approach } = useScroll({
    target: section,
    offset: ["start end", "start start"],
  });
  const { scrollYProgress: leaving } = useScroll({
    target: section,
    offset: ["end end", "end start"],
  });
  const switched = useRef(false);
  // Whether the deck is on screen because the switch put it there, which is the one arrival with no
  // scroll left to drive its entrance (see FeaturedStack's `enter`).
  const [switchedToDeck, setSwitchedToDeck] = useState(false);

  const choose = (next: WorkView) => {
    if (next === view) return;
    switched.current = true;
    setSwitchedToDeck(next === "scroll");
    setWorkView(next);
  };

  // A switch replaces the whole section, and the two layouts are wildly different heights — the
  // deck is several screens of pinned scroll, the grid about two. Chosen from partway down, the
  // page would be left wherever the old offset now lands, often past the section entirely. So it
  // goes back to the section's top, where the new layout starts — only when the visitor is already
  // inside it, never pulling the page DOWN to a section they have not reached yet.
  useIsoLayoutEffect(() => {
    if (!switched.current) return;
    switched.current = false;

    const element = section.current;
    if (!element) return;

    const { top } = element.getBoundingClientRect();
    if (top < 0) {
      // The deck's pin clears the fixed bar with its own padding, so it lands on the section's
      // exact top — where the nav's own /#work link lands it too. The grid's title starts flush
      // at that top, so it lands the bar's height short instead of underneath it.
      const clearance =
        view === "grid"
          ? (document.querySelector<HTMLElement>(".site-nav")?.offsetHeight ?? 0)
          : 0;
      const target = top + window.scrollY - clearance;
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else window.scrollTo({ top: target });
    }
  }, [view, lenis]);

  return (
    // Every way into a case page from here — card, deck, tile, archive row — is a link inside this
    // section, so one capture-phase listener records where the page was left for the case page's
    // back arrow (see lib/homeScroll), before the navigation moves anything.
    <section
      ref={section}
      id="work"
      className={`work-section${grid ? " work-section--grid" : ""}`}
      tabIndex={-1}
      onClickCapture={rememberHomeScroll}
    >
      {/* First in the section so a keyboard visitor meets it before the work it rearranges. It
          is fixed to the screen, so where it sits in the markup does not move it. */}
      {wide ? (
        <ViewSwitch
          approach={approach}
          leaving={leaving}
          view={view}
          onChange={choose}
        />
      ) : null}

      {grid ? (
        <WorkTiles approach={approach} />
      ) : stacked ? (
        <FeaturedStack enter={switchedToDeck} />
      ) : (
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

          {/* Each row is a full-measure band, one per screen-ish, so they enter on their own as you
              reach them rather than on a shared cascade — there is never more than one of them in
              view to cascade against. */}
          <div className="work-grid">
            {featured.map((work) => (
              <motion.article key={work.slug} {...enter}>
                <Link href={`/works/${work.slug}`} className="work-card__link">
                  <div className="frame frame--wide">
                    <Cover work={work} />
                  </div>
                  <div className="work-card__body">
                    <WorkCopy work={work} />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {/* The archive rows cascade because a compact list is the one place on the page where
          several things ARE in view together — exactly where a sequence reads as a sequence
          instead of as a block landing. When the pinned deck is active, the archive observes the
          real viewport edge rather than the shared threshold, so no trigger delay is inserted
          between the last featured handoff and "Also built" — it opens on a seam (see
          .work-archive--stacked) and nothing more. In the grid its four are already tiles, so the
          list has nothing left to add. */}
      {grid ? null : (
        <motion.div
          className={`gutter measure work-archive${
            stacked ? " work-archive--stacked" : ""
          }`}
          variants={reduce ? undefined : STAGGER}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "visible"}
          viewport={{
            once: true,
            margin: stacked ? "0px" : THRESHOLD,
          }}
        >
          <motion.h3 className="archive__title" variants={reduce ? undefined : rise}>
            Also built
          </motion.h3>
          <ul className="archive__list">
            {archive.map((item) => {
              const content = (
                <>
                  <span className="archive__name h3">{item.title}</span>
                  <span className="archive__note">{item.note}</span>
                  <span className="archive__year label">{item.year}</span>
                  {item.href && (
                    <ArrowUpRight
                      className="archive__arrow"
                      width="16"
                      height="16"
                      aria-hidden
                    />
                  )}
                </>
              );

              return (
                <motion.li
                  key={item.title}
                  className="archive__row"
                  variants={reduce ? undefined : rise}
                >
                  {item.href ? (
                    item.internal ? (
                      <Link href={item.href} className="archive__link">
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="archive__link"
                      >
                        {content}
                      </a>
                    )
                  ) : (
                    <div className="archive__link">{content}</div>
                  )}
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      )}
    </section>
  );
}
