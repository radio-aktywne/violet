import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listAlbums = orpcServerRootBase.core.listAlbums.handler(
  async ({ errors, input }) => {
    const { data: listAlbumsData } = await state.current.apis.peony.listAlbums({
      query: {
        limit: 18,
        page: input?.page,
        sort: "-publishedAt",
        where: {
          _status: { equals: "published" },
          ...(input?.query
            ? {
                or: [
                  { title: { like: input.query } },
                  { artist: { like: input.query } },
                ],
              }
            : {}),
          ...(input?.reviewer
            ? { "reviewers.slug": { equals: input.reviewer } }
            : {}),
        },
      },
    });

    if (listAlbumsData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listAlbumsData;
  },
);
