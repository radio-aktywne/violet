import { Cover, Kicker, Poster } from "@radio-aktywne/ui";
import { Fragment } from "react";

import type { SongPosterInput } from "./types";

import { LivePlayButton } from "../../../live-play-button";
import { PosterTitle } from "../poster-title";

export function SongPoster({ song }: SongPosterInput) {
  return (
    <Poster
      cover={
        <Cover color="ra-red">
          <LivePlayButton size="100%" />
        </Cover>
      }
      size="sm"
    >
      <Fragment key={JSON.stringify(song)}>
        {song.artist && <Kicker>{song.artist}</Kicker>}
        {song.title && <PosterTitle>{song.title}</PosterTitle>}
      </Fragment>
    </Poster>
  );
}
