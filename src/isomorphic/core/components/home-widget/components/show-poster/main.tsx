import { msg } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { Kicker, Poster, Theme } from "@radio-aktywne/ui";
import { compact } from "es-toolkit/array";
import { Fragment } from "react";

import type { ShowPosterInput } from "./types";

import { formatTiming } from "../../../../../../common/playback/lib/format-timing";
import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { LivePlayButton } from "../../../live-play-button";
import { PosterTitle } from "../poster-title";

export function ShowPoster({ show }: ShowPosterInput) {
  const { localization } = useLocalization();

  const topic = show.title === show.name ? undefined : show.title;
  const title = show.name ?? topic;
  const lead = title === topic ? undefined : topic;

  const event =
    show.event &&
    localization.localize(
      {
        live: msg({ message: "Live" }),
        prerecorded: msg({ message: "Premiere" }),
        replay: msg({ message: "Replay" }),
      }[show.event],
    );

  const timing =
    show.timing &&
    formatTiming({ locale: localization.locale, timing: show.timing })
      .formatted;

  const details = compact([event, timing]);
  const kicker = details.length > 0 ? details.join(" · ") : undefined;

  return (
    <Theme theme={{ primaryColor: "ra-red" }}>
      <Poster cover={<LivePlayButton />} size="sm">
        <Fragment key={JSON.stringify(show)}>
          {kicker && <Kicker>{kicker}</Kicker>}
          {title && <PosterTitle>{title}</PosterTitle>}
          {lead && (
            <Text lineClamp={1} size="xl">
              {lead}
            </Text>
          )}
        </Fragment>
      </Poster>
    </Theme>
  );
}
