import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listRecordings = orpcServerRootBase.core.listRecordings.handler(
  async ({ errors, input }) => {
    const { data: listRecordingsData } =
      await state.current.apis.peony.listRecordings({
        query: {
          limit: 8,
          page: input?.page,
          sort: "-publishedAt",
          where: {
            _status: { equals: "published" },
            ...(input?.query ? { title: { like: input.query } } : {}),
            ...(input?.show ? { "show.slug": { equals: input.show } } : {}),
          },
        },
      });

    if (listRecordingsData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listRecordingsData;
  },
);
