"use client";

import { useSyncExternalStore } from "react";

/**
 * Which layout the landing's work section wears on a desktop viewport: the pinned deck, or every
 * project at once as a grid. Chosen with the switch floating at the foot of the screen (see
 * ViewSwitch).
 *
 * Module state, the same lifetime as lib/homeScroll and for the same reason: it has to outlive the
 * landing page unmounting. A visitor who opens a case from the grid and comes back should land on
 * the grid — and the back arrow's remembered offset was measured in the grid's layout, so coming
 * back to the deck would put them somewhere else entirely. A hard load starts on the grid again —
 * the default, since it shows every project at once.
 */
export type WorkView = "scroll" | "grid";

let current: WorkView = "grid";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function setWorkView(next: WorkView) {
  if (next === current) return;
  current = next;
  listeners.forEach((listener) => listener());
}

/** The server answers the default, so the first client render matches what was served. */
export function useWorkView(): WorkView {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => "grid",
  );
}
