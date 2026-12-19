import { msg } from "@lingui/core/macro";
import { Cover, Poster } from "@radio-aktywne/ui";

import type { DefaultPosterInput } from "./types";

import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { LivePlayButton } from "../../../live-play-button";
import { PosterTitle } from "../poster-title";

export function DefaultPoster({}: DefaultPosterInput) {
  const { localization } = useLocalization();

  return (
    <Poster
      cover={
        <Cover color="ra-red">
          <LivePlayButton size="100%" />
        </Cover>
      }
      size="sm"
    >
      <PosterTitle>
        {localization.localize(msg({ message: "Radio Aktywne" }))}
      </PosterTitle>
    </Poster>
  );
}
