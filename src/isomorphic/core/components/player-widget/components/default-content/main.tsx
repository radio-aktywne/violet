import { msg } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { Player } from "@radio-aktywne/ui";

import type { DefaultContentInput } from "./types";

import { useLocalization } from "../../../../../localization/hooks/use-localization";

export function DefaultContent({}: DefaultContentInput) {
  const { localization } = useLocalization();

  return (
    <>
      <Player.Progress disabled={true} value={0} />
      <Player.Kicker>
        <Text truncate="end" variant="meta">
          {localization.localize(msg({ message: "Radio Aktywne" }))}
        </Text>
      </Player.Kicker>
    </>
  );
}
