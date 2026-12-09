/**
 * MY PAST — where the work comes from, as four words you open.
 *
 * The loud word on each row is a CATEGORY, not a brand, and that is the whole reason this
 * section works where a logo bar would not. A logo bar runs on borrowed recognition: it needs
 * marks a visitor can place, and of everything here only the Jets is one. A category needs no
 * recognition at all — "EDUCATION" carries itself at any scale, in the page's own typeface,
 * with nothing borrowed.
 *
 * Closed, the four words are a list of claims. Open, each one has to pay for itself, and every
 * panel answers in the same order so the four read as one form rather than four write-ups:
 * what it was, where, when, then the specifics.
 */
/**
 * ONE ROLE, in the slots every role on the page shares.
 *
 * A chapter used to BE a role — one word, one thing behind it — and EXPERIENCE is where that
 * stopped being true: several positions belong under one category word. Giving each of them a
 * display word of its own would have turned the section into a list of jobs, which is the logo
 * bar this design exists to avoid; leaving them out would have been dishonest.
 *
 * So the shared shape moved down a level. The promise is no longer "every panel answers in the
 * same order", it is "every ROLE does" — the same promise, and it now survives a panel holding
 * more than one. A chapter with a single role reads exactly as it did.
 */
export type PastRole = {
  /**
   * The heading, as exactly two lines: the lead, set large, then the line under it. On a job the
   * lead is the POSITION and the organisation sits under it — the job before the place, because
   * the role is the claim and the employer is the context for it. On the thesis, where there is no
   * employer, it is the paper's title and then "Honors Thesis"; on the degree, the university and
   * then the degree. The SLOTS are what every role shares, not the kind of noun that fills them.
   *
   * Two lines rather than one sentence because that shared shape is the whole point — the eye finds
   * the two facts in the same place every time instead of reading a paragraph to locate them.
   */
  lines: [string, string];
  /** Where the heading's SECOND line goes — the organisation, on a job: its site, or the page that
      announces the work where that says more than a homepage would. Absent where there is nowhere
      to send people. */
  href?: string;
  /** When, in small type under the heading. Absent only where there is no date to state. */
  period?: string;
  /** The specifics, one per line. Absent where the two heading lines and the link already say
      everything there is to say. */
  detail?: string[];
  /** Present only where the claim can be checked — the employer's site, the project's own case
      page, the thesis. `internal` marks a route on this site, which opens in place rather than in
      a new tab. */
  link?: { label: string; href: string; internal?: boolean };
};

export type PastChapter = {
  id: string;
  /** The word that stands at scale. Two words at most — it is set in caps and has to hold one
      line on a phone. */
  word: string;
  /**
   * What sits behind the word, most recent first. Usually one; EXPERIENCE holds several.
   *
   * An array even where there is only ever going to be one, because the alternative — flat fields
   * for the single case and a list for the many — is two ways to say the same thing, and every
   * rule that reads a chapter would have to handle both.
   */
  roles: PastRole[];
  /**
   * Photographs of the place, shown inside the panel under the specifics.
   *
   * They sit at the END of the panel rather than the top, so all four panels still open the same
   * way — what, where, when, the specifics — and the eye finds each of those in the same position
   * whichever row it opened. A chapter with pictures simply has more after that, which is the one
   * way to add them without costing the other three their shared shape.
   *
   * `ratio` is the frame's aspect, and it is also what sizes the frame: the gallery lays its shots
   * out so they SHARE one height and take widths in proportion to their ratios, so a 1.5 sits
   * between two 1s as a wide centre panel without anything having to declare a column. Omit it for
   * a square, which is what most of them are.
   *
   * The frame crops from the middle out — a photo whose own ratio is taller than its frame loses an
   * equal band off the top and the bottom, and never its centre.
   *
   * `zoom` pushes into the picture inside a frame it already fits, for shots where the subject sits
   * small in a wide scene. 1 is the photograph as shot; it crops from the centre, like `ratio`.
   *
   * `blur` is an 8px WebP of the shot, inlined, and it is what stands in the frame while the real
   * file is in flight. The frame's box is already reserved by `ratio`, so nothing here is holding
   * the layout together — this is only so an opening panel shows the shape and colour of the
   * photograph rather than a grey rectangle. Regenerate it whenever the photograph changes; the
   * whole set costs under a kilobyte, which is why it can be inlined at all (the same thumbnails as
   * JPEG run seven times larger — at this size a file is nearly all header).
   */
  gallery?: {
    src: string;
    alt: string;
    ratio?: number;
    zoom?: number;
    blur: string;
  }[];
};

export const past: PastChapter[] = [
  {
    id: "experience",
    // Several roles under one word. "Internship" was accurate when there was one and became a lie
    // when there were more — the tutoring post is a campus job, not an internship. A category
    // covers all of them without claiming anything, which is what every other word here does.
    word: "Experience",
    // Most recent first, which is the order a CV is read in and the order these were lived in.
    roles: [
      {
        // Both halves of the job, in one title: the engineering and the applied AI work are the same
        // role here (see the specifics), so neither word is a stretch on its own.
        lines: ["Software Engineer, Applied AI", "TaxCurb"],
        href: "https://taxcurb.net/",
        period: "Present",
        detail: [
          "Added compliance gates to CI/CD (tests, secret scanning, checks for personal data in logs) that blocked 14 failing releases, with no data-exposure incidents across 60 deploys.",
          "Built the Node.js/Express backend on the Firebase Admin SDK with token auth, per-user rate limiting and schema validation; passport and visa data stay on the server, at 250 ms p95 latency.",
          "Built Form 8843 generation from parsed I-20, DS-2019 and I-94 records, with LLM checks on day counts, visa dates and exempt years: 94% field accuracy, and manual review cut from 100% to 22%.",
          "Redesigned the travel-history and school-info steps from drop-off, error and time-per-step data: completion rose from 55% to 71%, and median filing time fell from 22 to 9 minutes across ~1,800 forms.",
        ],
        link: { label: "Visit TaxCurb", href: "https://taxcurb.net/" },
      },
      {
        // As the résumé has it: the studio is the role, Instructure the organisation. MicroJournal,
        // what was built there, is the first specific and the link below.
        lines: ["Startup & Innovation Studio (Contract)", "Instructure"],
        href: "https://www.instructure.com/",
        period: "Jan 2026 — May 2026",
        detail: [
          "Built MicroJournal with a team of four in Instructure's startup studio, taking it from requirements and design through development, testing and App Store submission.",
          "Used a public waitlist and feedback from Instructure engineers to check demand, choose fixes and decide what was ready to release.",
        ],
        // The case page rather than the repo: it is the whole product — what it is, why, and how —
        // and the repo is one link away from there.
        link: {
          label: "View Project",
          href: "/works/microjournal",
          internal: true,
        },
      },
      {
        lines: ["Systems Assistant & Student Tutor", "Caldwell University"],
        period: "2023 — 2025",
        detail: [
          "Peer Tutor, Nov 2024 — Feb 2025: tutored Data Structures, Algorithms, Front-End and Full-Stack Web Development, reaching up to 1,500 students.",
          "Systems Assistant, Feb 2023 — Dec 2023: ran audio-visual systems for campus events with 100+ attendees and fixed problems during them.",
        ],
      },
    ],
  },
  {
    id: "jets",
    // The Jets are the one name here a visitor will place, so the word is theirs. The detail
    // carries the collaboration rather than burying it: the role sat inside a Caldwell x Jets
    // team, and a bare "Data Analyst, New York Jets" would claim they employed him directly.
    word: "NY Jets",
    roles: [
      {
        lines: ["Data Analyst (Contract)", "New York Jets"],
        // The partnership announcement rather than the club's homepage: it is the page that shows
        // the Caldwell collaboration the detail below describes.
        href: "https://www.newyorkjets.com/news/jets-announce-caldwell-university-as-new-higher-education-partner",
        period: "Jan 2026 — May 2026",
        detail: [
          "A Caldwell University collaboration with the New York Jets.",
          "Led a five-person student analytics team through historical Jets data and survey responses from about 1,000 people, and found that college-aged fans made up 62% of respondents.",
          "Worked with the marketing team on three growth ideas and presented them to Jets executives; one estimate put game-day spend at about $110K for every 1,000 students converted.",
        ],
      },
    ],
    // A pair, and both are square as shot — so the frames crop nothing and the two sit as one
    // object. They also answer the two halves of the claim above: one is the work, one is the
    // place. The third shot from the visit is left out; three across this measure drops each of
    // them to a thumbnail, and a pair is the shape that keeps them at a size worth opening for.
    gallery: [
      {
        src: "/images/NYJETS_2.webp",
        blur: "data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAAAQAgCdASoIAAgABABoJQBOj+DE/wPl6riAAM19C/TUtzbnFSAXD0K5jwAIxMAZbskT8WQAAAA=",
        alt: "Presenting the fan-segment analysis to the room at the Jets facility.",
      },
      {
        src: "/images/NYJETS_3.webp",
        blur: "data:image/webp;base64,UklGRkAAAABXRUJQVlA4IDQAAACwAQCdASoIAAgABABoJZQCdADbGlAwAP6jZeFBdl4tnnqyLz0jbo0lYKs+YAJOxBcWVVAA",
        alt: "Pratiush on the practice field, the Jets logo on the facility behind him.",
      },
    ],
  },
  {
    id: "research",
    word: "Research Paper",
    roles: [
      {
        // The one row where the first line is not an organisation. A thesis has no employer — the
        // paper IS the thing, so it takes the heading slot and "Honors Thesis" drops to the line
        // that says what it is, exactly where a role sits on every other row. The shape is
        // unchanged; only what fills it is. Where it was published used to live on this line and
        // is gone: the link below already says the paper can be read, and saying it twice made the
        // heading about a database rather than about the work.
        lines: ["AI Sycophancy and LLM Reliability", "Honors Thesis"],
        period: "2026",
        detail: [
          "Modeled why LLMs tuned on RLHF drift toward sycophancy, and traced the five-stage loop vulnerable users are susceptible to: emotional trigger, biased query, sycophantic response, flawed belief update, amplification.",
          "Defined boundary conditions and falsifiable predictions, then specified a four-tier mitigation framework across training, product guardrails and interface design. Applies directly to LLM evaluation, alignment, and trust and safety.",
        ],
        // Named for its destination rather than the click. "Click here" tells a screen reader
        // nothing when links are read out of context, and the arrow already says it is a link
        // leaving the site — so the words are free to say what is at the other end.
        link: {
          label: "Read Paper",
          href: "https://www.jstor.org/stable/community.42398302",
        },
      },
    ],
    // BOTH FRAMES TAKE THE LEFT ONE'S 4:3. Left at its native ratio and right at its own, the pair
    // came out a wide landscape beside a narrow portrait — two pictures of the same poster session
    // that read as two different things. Matching them makes it one pair, and the price is paid by
    // the portrait: a 3:4 photograph in a 4:3 frame loses an equal band off the top and the bottom,
    // and keeps the poster and him from the chest up.
    gallery: [
      {
        src: "/images/honors_1.webp",
        blur: "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAAAQAgCdASoIAAYABABoJYgCdH8AGBi0ZldYAPRM0m0xcfgfZxb9/7aZLg4B3SnkP8vj3tjIxOHP4Ik24oAAAA==",
        alt: "Presenting the thesis poster at the Caldwell University research symposium.",
        ratio: 4 / 3,
      },
      {
        src: "/images/honors_2.webp",
        blur: "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoGAAgABABoJagCdAEUmfIBQAD3276EXaMSj5h2pedn+55o5o9a2aFpmxLlcDNIIChsVtgAAAA=",
        alt: "Pratiush standing beside his thesis poster at the symposium.",
        ratio: 4 / 3,
      },
    ],
  },
  {
    id: "education",
    word: "Education",
    roles: [
      {
        // The GPA rides the end of the degree line rather than taking a row of its own below. It is
        // part of what the degree IS, not a separate specific about it — and given a line to itself
        // it read as the panel's headline number, which is more weight than a GPA should carry
        // against the degree it belongs to. Here it closes the sentence, where it is available to
        // anyone looking for it and quiet to everyone else.
        lines: [
          "Caldwell University",
          "B.S. Computer Science, minor in Business Analytics · 3.85 GPA",
        ],
        detail: [
          "Honors Student · Dean's List (8×) · Recognition Award · Co-founder & Secretary of Computer Science Club · University Choir",
        ],
      },
    ],
    // A triptych, with the graduation portrait held in the middle and given a wide frame — the
    // widest thing here, flanked by two squares at the same height. The other two are the two
    // halves of the line above it: the podium is the honours student, the club fair table is the
    // club he co-founded. The wide centre is a 3:2 cut of a 3:4 photograph, so it loses an equal
    // band off the top and the bottom and keeps the cap, the face and the diploma.
    gallery: [
      // The two squares are pushed in a quarter; the wide centre is not. Both flanking shots are
      // wide rooms with a small subject in them — a hall from the back, a table from across the
      // floor — and at a 199px frame the subject was a detail rather than the picture. The
      // graduation portrait needs none of it: its subject already fills the frame.
      {
        src: "/images/Edu_2.webp",
        blur: "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADwAQCdASoFAAgABABoJbACdAD0ofcU4kAA/ua/Nd7OFODuYbGTvAO/GqgLqmFhJ/KnguPx32IFvgMAAAA=",
        alt: "Speaking at a podium at a Caldwell University event.",
        zoom: 1.25,
      },
      {
        src: "/images/Edu_1.webp",
        blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADQAQCdASoGAAgABABoJQBOgB6J4emTQAD+n7rtA5NiRZCajd4aSY2susfRLy42yDjxsWFK7oAAAA==",
        alt: "Pratiush at graduation in cap and gown, holding his Caldwell University diploma.",
        ratio: 1.5,
      },
      {
        src: "/images/Edu_3.webp",
        blur: "data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoIAAgABABoJbACdAELMk0VYAD+tAl07IF8lvQMpKDcFYrVAMpK8Y+CdLM5wo/5Ndikl8bTdZIR3HcAAAA=",
        alt: "At the Computer Science Club table during the Caldwell University club fair.",
        zoom: 1.25,
      },
    ],
  },
];
