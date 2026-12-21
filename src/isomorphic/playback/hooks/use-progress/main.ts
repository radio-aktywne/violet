import { useMemo } from "react";

import type { UseProgressInput, UseProgressOutput } from "./types";

import { useNow } from "../../../../client/generic/hooks/use-now";
import { usePlayback } from "../use-playback";

export function useProgress({ timing }: UseProgressInput): UseProgressOutput {
  const { playback } = usePlayback();
  const { timestamp } = useNow();

  const progress = useMemo(() => {
    if (timing === undefined) return undefined;

    const duration = timing.end - timing.start;
    const position = timestamp - playback.delay - timing.start;

    return {
      duration: duration,
      position: position,
      timestamp: timestamp,
    };
  }, [playback.delay, timestamp, timing]);

  return useMemo(() => ({ progress: progress }), [progress]);
}
