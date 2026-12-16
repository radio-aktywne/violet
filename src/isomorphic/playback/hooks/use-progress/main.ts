import { clamp } from "es-toolkit/math";
import { useMemo } from "react";

import type { UseProgressInput, UseProgressOutput } from "./types";

import { useFrame } from "../../../../client/generic/hooks/use-frame";
import { usePlayback } from "../use-playback";

export function useProgress({ timing }: UseProgressInput): UseProgressOutput {
  const { playback } = usePlayback();
  const { timestamp } = useFrame();

  const progress = useMemo(() => {
    if (timing === undefined) return undefined;

    const duration = timing.end - timing.start;
    const position = timestamp - playback.delay - timing.start;

    return { duration: duration, position: clamp(position, 0, duration) };
  }, [playback.delay, timestamp, timing]);

  return useMemo(() => ({ progress: progress }), [progress]);
}
