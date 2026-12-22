import { msg } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { Cover, Kicker, Poster, Theme } from "@radio-aktywne/ui";
import { skipToken, useQuery } from "@tanstack/react-query";
import { compact } from "es-toolkit/array";
import { Fragment } from "react";

import type { ShowPosterInput } from "./types";

import { orpcClientSideQueryClient } from "../../../../../../client/orpc/vars/clients";
import { dayjs } from "../../../../../../common/dates/vars/dayjs";
import { formatTiming } from "../../../../../../common/playback/lib/format-timing";
import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../routing/components/localized-link";
import { LivePlayButton } from "../../../live-play-button";
import { PosterTitle } from "../poster-title";

export function ShowPoster({ show }: ShowPosterInput) {
  const { localization } = useLocalization();

  const instancesListInput =
    show.id && show.timing
      ? {
          end: dayjs.unix(show.timing.end).toISOString(),
          show: show.id,
          start: dayjs.unix(show.timing.start).toISOString(),
        }
      : skipToken;

  const instancesListQuery = useQuery(
    orpcClientSideQueryClient.core.listInstances.queryOptions({
      input: instancesListInput,
    }),
  );

  const [instance] = instancesListQuery.data?.instances ?? [];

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
      <Poster
        cover={
          <Cover color="ra-red">
            <LivePlayButton size="100%" />
          </Cover>
        }
        size="sm"
      >
        <Fragment key={JSON.stringify(show)}>
          {kicker && <Kicker>{kicker}</Kicker>}
          {title && (
            <PosterTitle>
              {instance ? (
                <Text
                  component={LocalizedLink}
                  href={`/shows/${instance.show.slug}`}
                  inherit={true}
                >
                  {title}
                </Text>
              ) : (
                title
              )}
            </PosterTitle>
          )}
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
