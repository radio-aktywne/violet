import { useCallback, useMemo } from "react";

import type { UsePlaybackInput, UsePlaybackOutput } from "./types";

import { useGlobalState } from "../../../state/hooks/use-global-state";

export function usePlayback({}: UsePlaybackInput = {}): UsePlaybackOutput {
  const { state } = useGlobalState();

  const mute = useCallback(() => {
    state.current.playback.muted = true;
  }, [state.current]);

  const pause = useCallback(() => {
    state.current.playback.playing = false;
  }, [state.current]);

  const play = useCallback(() => {
    state.current.playback.playing = true;
  }, [state.current]);

  const setVolume = useCallback(
    (volume: number) => {
      if (volume > 0) state.current.playback.volume = volume;
      state.current.playback.muted = volume === 0;
    },
    [state.current],
  );

  const unmute = useCallback(() => {
    state.current.playback.muted = false;
  }, [state.current]);

  const playback = useMemo(
    () => ({
      ...state.snapshot.playback,
      mute: mute,
      pause: pause,
      play: play,
      setVolume: setVolume,
      unmute: unmute,
    }),
    [mute, pause, play, setVolume, state.snapshot.playback, unmute],
  );

  return useMemo(() => ({ playback: playback }), [playback]);
}
