import { uniq } from "es-toolkit/array";

import { dayjs } from "../../../../../../../../common/dates/vars/dayjs";
import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listInstances = orpcServerRootBase.core.listInstances.handler(
  async ({ errors, input }) => {
    const { data: instancesListData } =
      await state.current.apis.beaver.instancesList({
        query: {
          end: JSON.stringify(input.end),
          include: JSON.stringify({ event: true }),
          order: JSON.stringify({ start: "asc" }),
          start: JSON.stringify(input.start),
          where: JSON.stringify(
            input.show ? { event: { is: { showId: input.show } } } : {},
          ),
        },
      });

    if (instancesListData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    const ids = uniq(
      instancesListData.instances.flatMap((instance) =>
        instance.event?.showId ? [instance.event.showId] : [],
      ),
    );

    if (ids.length === 0) return { instances: [] };

    const { data: listShowsData } = await state.current.apis.peony.listShows({
      query: {
        limit: 0,
        where: {
          _status: { equals: "published" },
          id: { in: ids.join(",") },
        },
      },
    });

    if (listShowsData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    const shows = new Map(listShowsData.docs.map((show) => [show.id, show]));

    const instances = instancesListData.instances.flatMap((instance) => {
      if (!instance.event?.showId) return [];

      const show = shows.get(instance.event.showId);

      if (show === undefined) return [];

      const start = dayjs.tz(instance.start, instance.event.timezone);
      const end = start.add(dayjs.duration(instance.duration));

      return [
        {
          end: end.toISOString(),
          show: show,
          start: start.toISOString(),
          type: instance.event.type,
        },
      ];
    });

    return { instances: instances };
  },
);
