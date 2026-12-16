import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listRecordedShows =
  orpcServerRootBase.core.listRecordedShows.handler(async ({ errors }) => {
    const { data: listShowsData } = await state.current.apis.peony.listShows({
      query: {
        depth: 0,
        limit: 0,
        sort: "title",
        where: {
          _status: { equals: "published" },
          "recordings._status": { equals: "published" },
        },
      },
    });

    if (listShowsData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listShowsData;
  });
