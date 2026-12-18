import { msg } from "@lingui/core/macro";
import { attemptAsync } from "es-toolkit/util";
import { useEffect, useEffectEvent } from "react";

import type { FilePlaybackInput } from "./types";

import { useNotifications } from "../../../../isomorphic/notifications/hooks/use-notifications";
import { usePlayback } from "../../../../isomorphic/playback/hooks/use-playback";

export function FilePlayback({ element, url }: FilePlaybackInput) {
  const { notifications } = useNotifications();
  const { playback } = usePlayback();

  const handleError = useEffectEvent(() => {
    playback.pause();
    notifications.error({
      message: msg({ message: "Failed to play the recording" }),
    });
  });

  useEffect(() => {
    const controller = new AbortController();

    element.addEventListener("pause", playback.pause, {
      signal: controller.signal,
    });

    element.addEventListener("play", playback.play, {
      signal: controller.signal,
    });

    return () => controller.abort();
  }, [element, playback.pause, playback.play]);

  useEffect(() => {
    element.src = url;

    return () => {
      element.removeAttribute("src");
      element.load();
    };
  }, [element, url]);

  useEffect(() => {
    if (!playback.playing) {
      element.pause();
      return;
    }

    const controller = new AbortController();

    const play = async () => {
      const [error] = await attemptAsync(() => element.play());

      if (error && !controller.signal.aborted) handleError();
    };

    void play();

    return () => controller.abort();
  }, [element, playback.playing, url]);

  return null;
}
