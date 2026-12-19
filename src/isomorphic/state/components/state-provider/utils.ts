import { proxy } from "valtio";

import type { State } from "../../types";

export function createInitialState() {
  return proxy({
    history: { entries: [] },
    playback: {
      connected: false,
      delay: 0,
      muted: false,
      playing: false,
      volume: 100,
    },
  } satisfies State);
}
