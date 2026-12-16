import { useEffect, useMemo, useState } from "react";

import type { UseFrameInput, UseFrameOutput } from "./types";

export function useFrame({}: UseFrameInput = {}): UseFrameOutput {
  const [timestamp, setTimestamp] = useState(() => Date.now() / 1000);

  useEffect(() => {
    const controller = new AbortController();

    const tick = () => {
      if (controller.signal.aborted) return;

      setTimestamp(Date.now() / 1000);
      window.requestAnimationFrame(tick);
    };

    window.requestAnimationFrame(tick);

    return () => controller.abort();
  }, []);

  return useMemo(() => ({ timestamp: timestamp }), [timestamp]);
}
