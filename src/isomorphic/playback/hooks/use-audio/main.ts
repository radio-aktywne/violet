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

  const subscribePosition = useCallback((notify: () => void) => {
    const controller = new AbortController();

    const tick = () => {
      if (controller.signal.aborted) return;

      notify();
      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);

    return () => controller.abort();
  }, []);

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

  const progress = useMemo(() => {
    if (duration === undefined || position === undefined) return undefined;
    if (!Number.isFinite(duration)) return undefined;

    return { duration: duration, position: position };
  }, [duration, position]);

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
