"use client";

import { Box, Text } from "@mantine/core";
import { useQuery } from "@tanstack/react-query";
import { Fragment } from "react";

import type { ScheduleMarqueeInput } from "./types";

import { dayjs } from "../../../../common/dates/vars/dayjs";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../isomorphic/routing/components/localized-link";
import { useNow } from "../../../generic/hooks/use-now";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import classes from "./styles.module.css";

export function ScheduleMarquee({}: ScheduleMarqueeInput) {
  const { localization } = useLocalization();
  const { timestamp } = useNow();

  const hour = dayjs.unix(timestamp).startOf("hour");

  const instancesListQuery = useQuery(
    orpcClientSideQueryClient.core.listInstances.queryOptions({
      input: {
        end: hour.add(1, "day").toISOString(),
        start: hour.toISOString(),
      },
    }),
  );

  const instances = (instancesListQuery.data?.instances ?? []).filter(
    (instance) => dayjs(instance.end).unix() > timestamp,
  );

  return (
    <Box className={classes.root}>
      {instances.length > 0 && (
        <Box
          className={classes.track}
          style={{ "--schedule-marquee-count": `${instances.length}` }}
        >
          {[false, true].map((copy) => (
            <Text
              aria-hidden={copy || undefined}
              className={classes.part}
              component="span"
              key={`${copy}`}
              variant="meta"
            >
              {instances.map((instance, index) => (
                <Fragment key={`${instance.show.id} ${instance.start}`}>
                  {index > 0 && "   ·   "}
                  {dayjs(instance.start)
                    .locale(localization.locale)
                    .format("LT")}{" "}
                  <Text
                    component={LocalizedLink}
                    href={`/shows/${instance.show.slug}`}
                    inherit={true}
                    tabIndex={copy ? -1 : undefined}
                  >
                    {instance.show.title}
                  </Text>
                </Fragment>
              ))}
            </Text>
          ))}
        </Box>
      )}
    </Box>
  );
}
