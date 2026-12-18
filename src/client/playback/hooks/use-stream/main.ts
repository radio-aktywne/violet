import { useCallback, useMemo, useRef } from "react";

import type { UseStreamInput, UseStreamOutput } from "./types";

import { parseMetadata } from "../../../../common/playback/lib/parse-metadata";
import { useGlobalState } from "../../../../isomorphic/state/hooks/use-global-state";

export function useStream({}: UseStreamInput = {}): UseStreamOutput {
  const { state } = useGlobalState();

  const joined = useRef(false);

  const clear = useCallback(() => {
    joined.current = false;
    state.current.playback.connected = false;
    state.current.playback.item = undefined;
  }, [state.current]);

  const receive = useCallback(
    (metadata: unknown) => {
      const { item } = parseMetadata({ metadata: metadata });

      if (joined.current && item?.type === "song" && item.timing !== undefined)
        state.current.playback.delay = Date.now() / 1000 - item.timing.start;

      joined.current = true;
      state.current.playback.connected = true;
      state.current.playback.item = item;
    },
    [state.current],
  );

  const stream = useMemo(
    () => ({ clear: clear, receive: receive }),
    [clear, receive],
  );

  return useMemo(() => ({ stream: stream }), [stream]);
}
