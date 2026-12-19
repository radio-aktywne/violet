"use client";

import { msg } from "@lingui/core/macro";
import { Divider, Group, NavLink, Stack, Text, Title } from "@mantine/core";
import {
  Kicker,
  Poster,
  Section,
  SectionHeading,
  Theme,
} from "@radio-aktywne/ui";
import { useSuspenseQuery } from "@tanstack/react-query";
import { range } from "es-toolkit/math";
import { omitBy } from "es-toolkit/object";
import { isUndefined } from "es-toolkit/predicate";
import { upperFirst } from "es-toolkit/string";
import { Fragment, useCallback, useEffect } from "react";

import type { ScheduleWidgetInput } from "./types";

import { dayjs } from "../../../../common/dates/vars/dayjs";
import { createUrl } from "../../../../common/generic/lib/create-url";
import { useLocalization } from "../../../../isomorphic/localization/hooks/use-localization";
import { LocalizedLink } from "../../../../isomorphic/routing/components/localized-link";
import { useDelocalizedPathname } from "../../../../isomorphic/routing/hooks/use-delocalized-pathname";
import { useLocalizedRouter } from "../../../../isomorphic/routing/hooks/use-localized-router";
import { useNow } from "../../../generic/hooks/use-now";
import { orpcClientSideQueryClient } from "../../../orpc/vars/clients";
import { InstanceCard } from "./components/instance-card";
import { constants } from "./constants";

export function ScheduleWidget({ day }: ScheduleWidgetInput) {
  const { router } = useLocalizedRouter();
  const { pathname: path } = useDelocalizedPathname();

  const { localization } = useLocalization();
  const { timestamp } = useNow();

  const today = dayjs
    .unix(timestamp)
    .locale(localization.locale)
    .startOf("day");
  const days = range(constants.limits.days).map((index) =>
    today.add(index, "day"),
  );
  const end = today.add(constants.limits.days, "day");

  const chosen = days.find((date) => date.format("YYYY-MM-DD") === day);
  const selected = chosen ?? today;

  const instancesListQuery = useSuspenseQuery(
    orpcClientSideQueryClient.core.listInstances.queryOptions({
      input: { end: end.toISOString(), start: today.toISOString() },
    }),
  );

  const instances = instancesListQuery.data.instances.filter(
    (instance) =>
      dayjs(instance.end).isAfter(selected) &&
      dayjs(instance.start).isBefore(selected.add(1, "day")),
  );

  const week = new Intl.DateTimeFormat(localization.locale, {
    day: "numeric",
    month: "long",
  }).formatRange(today.toDate(), end.subtract(1, "day").toDate());

  const relatives = [msg({ message: "Today" }), msg({ message: "Tomorrow" })];

  const getHref = useCallback(
    (day?: string) =>
      createUrl({ path: path, query: omitBy({ day: day }, isUndefined) }).url,
    [path],
  );

  useEffect(() => {
    if (day !== undefined && chosen === undefined) router.replace(getHref());
  }, [chosen, day, getHref, router]);

  return (
    <Theme theme={{ primaryColor: "ra-red" }}>
      <Poster>
        <Kicker>
          {localization.localize(msg({ message: `Week · ${week}` }))}
        </Kicker>
        <Title>{localization.localize(msg({ message: "Schedule" }))}</Title>
        <Group gap="xl">
          {days.map((date, index) => {
            const relative = relatives[index];

            return (
              <NavLink
                active={date.isSame(selected, "day")}
                component={LocalizedLink}
                href={getHref(
                  index > 0 ? date.format("YYYY-MM-DD") : undefined,
                )}
                key={date.format("YYYY-MM-DD")}
                label={
                  relative
                    ? localization.localize(relative)
                    : upperFirst(date.format("dddd"))
                }
              />
            );
          })}
        </Group>
      </Poster>
      <Section>
        {instances.length === 0 ? (
          <>
            <SectionHeading
              title={localization.localize(msg({ message: "No shows" }))}
            />
            <Text size="xl">
              {localization.localize(
                msg({ message: "Nothing is scheduled for this day" }),
              )}
            </Text>
          </>
        ) : (
          <Stack gap="lg">
            {instances.map((instance, index) => (
              <Fragment key={`${instance.show.id} ${instance.start}`}>
                {index > 0 && <Divider variant="strong" />}
                <InstanceCard instance={instance} now={timestamp} />
              </Fragment>
            ))}
          </Stack>
        )}
      </Section>
    </Theme>
  );
}
