import { msg } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { Kicker, Player } from "@radio-aktywne/ui";
import { compact } from "es-toolkit/array";
import { TbMicrophone } from "react-icons/tb";

import type { ShowContentInput } from "./types";

import { formatTiming } from "../../../../../../common/playback/lib/format-timing";
import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { useProgress } from "../../../../../playback/hooks/use-progress";

export function ShowContent({ show }: ShowContentInput) {
  const { localization } = useLocalization();
  const { progress } = useProgress({ timing: show.timing });

  const topic = show.title === show.name ? undefined : show.title;
  const title = topic ?? show.name;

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

  const details = compact([event, topic && show.name]);
  const kicker = details.length > 0 ? details.join(" · ") : undefined;

  return (
    <>
      <Player.Progress
        disabled={true}
        max={progress?.duration}
        rate={progress ? 1 : 0}
        timestamp={progress && progress.timestamp * 1000}
        value={progress?.position ?? 0}
      />
      <Player.Cover>
        <TbMicrophone />
      </Player.Cover>
      {kicker && (
        <Player.Kicker>
          {show.event === "live" ? (
            <Kicker>{kicker}</Kicker>
          ) : (
            <Text truncate="end" variant="meta">
              {kicker}
            </Text>
          )}
        </Player.Kicker>
      )}
      {title && <Player.Title>{title}</Player.Title>}
      {timing && <Player.Time>{timing}</Player.Time>}
    </>
  );
}
