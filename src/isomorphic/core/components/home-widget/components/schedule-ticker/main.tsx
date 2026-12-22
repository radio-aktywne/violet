import { msg } from "@lingui/core/macro";
import { Box, Text } from "@mantine/core";

import type { ScheduleTickerInput } from "./types";

import { ScheduleMarquee } from "../../../../../../client/core/components/schedule-marquee";
import { Hydrated } from "../../../../../generic/components/hydrated";
import { useLocalization } from "../../../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../../../routing/components/localized-link";
import classes from "./styles.module.css";

export function ScheduleTicker({}: ScheduleTickerInput) {
  const { localization } = useLocalization();

  return (
    <Box className={classes.root}>
      <Box className={classes.marquee}>
        <Hydrated>
          <ScheduleMarquee />
        </Hydrated>
      </Box>
      <Text component={LocalizedLink} href="/schedule" variant="meta">
        {localization.localize(msg({ message: "Schedule" }))} →
      </Text>
    </Box>
  );
}
