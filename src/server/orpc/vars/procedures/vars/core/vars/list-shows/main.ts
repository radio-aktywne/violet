import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listShows = orpcServerRootBase.core.listShows.handler(
  async ({ errors, input }) => {
    const { data: listShowsData } = await state.current.apis.peony.listShows({
      query: {
        limit: 0,
        where: {
          _status: { equals: "published" },
          ...(input?.host ? { "hosts.slug": { equals: input.host } } : {}),
          ...(input?.query ? { title: { like: input.query } } : {}),
        },
      },
    });

    if (listShowsData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listShowsData;
  },
);
