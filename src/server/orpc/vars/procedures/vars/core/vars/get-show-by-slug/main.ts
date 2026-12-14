import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const getShowBySlug = orpcServerRootBase.core.getShowBySlug.handler(
  async ({ errors, input }) => {
    const { data: currentShowsListData } =
      await state.current.apis.peony.listShows({
        query: {
          limit: 1,
          where: {
            _status: { equals: "published" },
            slug: { equals: input.slug },
          },
        },
      });

    if (currentShowsListData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const [currentShow] = currentShowsListData.docs;

    if (currentShow !== undefined) return currentShow;

    const { data: previousShowsListData } =
      await state.current.apis.peony.listShows({
        query: {
          limit: 1,
          where: {
            _status: { equals: "published" },
            previousSlugs: { equals: input.slug },
          },
        },
      });

    if (previousShowsListData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const [previousShow] = previousShowsListData.docs;

    if (previousShow !== undefined) return previousShow;

    throw errors.NOT_FOUND();
  },
);
