import { useCallback, useMemo, useSyncExternalStore } from "react";

import type { UseAudioInput, UseAudioOutput } from "./types";

import { useSafeContext } from "../../../generic/hooks/use-safe-context";
import { PlaybackContext } from "../../contexts/playback";

export function useAudio({}: UseAudioInput = {}): UseAudioOutput {
  const { elements } = useSafeContext(PlaybackContext);

  const subscribeDuration = useCallback(
    (notify: () => void) => {
      const controller = new AbortController();

      elements.file?.addEventListener("durationchange", notify, {
        signal: controller.signal,
      });

      elements.file?.addEventListener("emptied", notify, {
        signal: controller.signal,
      });

      return () => controller.abort();
    },
    [elements.file],
  );

  const subscribePosition = useCallback(
    (notify: () => void) => {
      const controller = new AbortController();

      elements.file?.addEventListener("emptied", notify, {
        signal: controller.signal,
      });

      elements.file?.addEventListener("timeupdate", notify, {
        signal: controller.signal,
      });

      return () => controller.abort();
    },
    [elements.file],
  );

  const subscribeRate = useCallback(
    (notify: () => void) => {
      const controller = new AbortController();

      for (const event of [
        "emptied",
        "pause",
        "playing",
        "ratechange",
        "seeked",
        "seeking",
        "waiting",
      ])
        elements.file?.addEventListener(event, notify, {
          signal: controller.signal,
        });

      return () => controller.abort();
    },
    [elements.file],
  );

  const duration = useSyncExternalStore(
    subscribeDuration,
    () => elements.file?.duration,
    () => undefined,
  );

  const position = useSyncExternalStore(
    subscribePosition,
    () => elements.file?.currentTime,
    () => undefined,
  );

  const rate = useSyncExternalStore(
    subscribeRate,
    () =>
      elements.file === null ||
      elements.file.paused ||
      elements.file.seeking ||
      elements.file.readyState < HTMLMediaElement.HAVE_FUTURE_DATA
        ? 0
        : elements.file.playbackRate,
    () => 0,
  );

  const progress = useMemo(() => {
    if (duration === undefined || position === undefined) return undefined;
    if (!Number.isFinite(duration)) return undefined;

    return { duration: duration, position: position, rate: rate };
  }, [duration, position, rate]);

  const seek = useCallback(
    (time: number) => {
      if (elements.file === null) return;

      elements.file.currentTime = time;
    },
    [elements.file],
  );

  const audio = useMemo(
    () => ({ progress: progress, seek: seek }),
    [progress, seek],
  );

  return useMemo(() => ({ audio: audio }), [audio]);
}
