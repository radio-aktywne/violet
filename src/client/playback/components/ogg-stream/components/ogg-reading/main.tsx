import { delay } from "es-toolkit/promise";
import { attemptAsync } from "es-toolkit/util";
import { IcecastReadableStream } from "icecast-metadata-js";
import { useEffect } from "react";

import type { OggReadingInput } from "./types";

import { useStream } from "../../../../hooks/use-stream";
import { constants } from "./constants";

export function OggReading({ url }: OggReadingInput) {
  const { stream } = useStream();

  useEffect(() => {
    const controller = new AbortController();

    const read = async () => {
      const response = await fetch(url, { signal: controller.signal });

      const reader = new IcecastReadableStream(response, {
        metadataTypes: ["ogg"],
        onMetadata: ({ metadata }) => stream.receive(metadata),
      });

      await reader.startReading();
    };

    const follow = async () => {
      while (!controller.signal.aborted) {
        await attemptAsync(read);

        if (controller.signal.aborted) return;

        stream.clear();

        await attemptAsync(() =>
          delay(constants.retry.delay, { signal: controller.signal }),
        );
      }
    };

    void follow();

    return () => controller.abort();
  }, [stream.clear, stream.receive, url]);

  return null;
}
