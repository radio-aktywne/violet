"use client";

import { msg } from "@lingui/core/macro";
import { Tooltip } from "@mantine/core";
import { Player } from "@radio-aktywne/ui";
import { TbBroadcast } from "react-icons/tb";

import type { PlayerWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { usePlayback } from "../../../playback/hooks/use-playback";
import { DefaultContent } from "./components/default-content";
import { ShowContent } from "./components/show-content";
import { SongContent } from "./components/song-content";

export function PlayerWidget({}: PlayerWidgetInput) {
  const { localization } = useLocalization();
  const { playback } = usePlayback();

  const muteLabel = localization.localize(
    playback.muted ? msg({ message: "Unmute" }) : msg({ message: "Mute" }),
  );

  const toggleLabel = localization.localize(
    playback.playing ? msg({ message: "Pause" }) : msg({ message: "Play" }),
  );

  return (
    <Player
      color={
        playback.item &&
        { show: "ra-red", song: "ra-green" }[playback.item.type]
      }
    >
      {!playback.item && <DefaultContent />}
      {playback.item?.type === "show" && <ShowContent show={playback.item} />}
      {playback.item?.type === "song" && <SongContent song={playback.item} />}
      <Player.Toggle
        aria-label={toggleLabel}
        onClick={playback.playing ? playback.pause : playback.play}
        playing={playback.playing}
      />
      <Tooltip label={muteLabel}>
        <Player.Mute
          aria-label={muteLabel}
          muted={playback.muted}
          onClick={playback.muted ? playback.unmute : playback.mute}
        />
      </Tooltip>
      <Player.Volume
        onChange={playback.setVolume}
        thumbLabel={localization.localize(msg({ message: "Volume" }))}
        value={playback.muted ? 0 : playback.volume}
      />
      {playback.item && (
        <Tooltip label={localization.localize(msg({ message: "Live radio" }))}>
          <Player.Indicator>
            <TbBroadcast />
          </Player.Indicator>
        </Tooltip>
      )}
    </Player>
  );
}
