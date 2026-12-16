import { proxy } from "valtio";

import type { State } from "../../types";

export function createInitialState() {
  return proxy({
    history: { entries: [] },
    playback: { delay: 0, muted: false, playing: false, volume: 100 },
  } satisfies State);
}
