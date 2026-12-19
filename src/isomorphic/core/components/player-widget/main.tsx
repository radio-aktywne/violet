"use client";

import { msg } from "@lingui/core/macro";
import { Tooltip } from "@mantine/core";
import { Player } from "@radio-aktywne/ui";
import { useCallback } from "react";
import { TbBroadcast } from "react-icons/tb";

import type { PlayerWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { usePlayback } from "../../../playback/hooks/use-playback";
import { DefaultContent } from "./components/default-content";
import { RecordingContent } from "./components/recording-content";
import { ShowContent } from "./components/show-content";
import { SongContent } from "./components/song-content";

export function PlayerWidget({}: PlayerWidgetInput) {
  const { localization } = useLocalization();
  const { playback } = usePlayback();

  const type = playback.recording ? "recording" : playback.item?.type;

  const handleBack = useCallback(() => {
    playback.setRecording(undefined);
    playback.play();
  }, [playback.play, playback.setRecording]);

  const backLabel = localization.localize(msg({ message: "Back to radio" }));

  const indicatorLabel = localization.localize(
    playback.connected
      ? msg({ message: "Live radio" })
      : msg({ message: "Connecting to the radio" }),
  );

  const muteLabel = localization.localize(
    playback.muted ? msg({ message: "Unmute" }) : msg({ message: "Mute" }),
  );

  const toggleLabel = localization.localize(
    playback.playing ? msg({ message: "Pause" }) : msg({ message: "Play" }),
  );

  return (
    <Player
      color={
        type && { recording: "ra-blue", show: "ra-red", song: "ra-green" }[type]
      }
    >
      {playback.recording ? (
        <RecordingContent
          key={playback.recording.slug}
          recording={playback.recording}
        />
      ) : (
        <>
          {!playback.item && <DefaultContent />}
          {playback.item?.type === "show" && (
            <ShowContent
              key={JSON.stringify(playback.item)}
              show={playback.item}
            />
          )}
          {playback.item?.type === "song" && (
            <SongContent
              key={JSON.stringify(playback.item)}
              song={playback.item}
            />
          )}
        </>
      )}
      <Player.Toggle
        aria-label={toggleLabel}
        loading={!playback.connected && !playback.recording}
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
      {playback.recording ? (
        <Tooltip label={backLabel}>
          <Player.Action aria-label={backLabel} onClick={handleBack}>
            <TbBroadcast />
          </Player.Action>
        </Tooltip>
      ) : (
        <Tooltip label={indicatorLabel}>
          <Player.Indicator disabled={!playback.connected}>
            <TbBroadcast />
          </Player.Indicator>
        </Tooltip>
      )}
    </Player>
  );
}
