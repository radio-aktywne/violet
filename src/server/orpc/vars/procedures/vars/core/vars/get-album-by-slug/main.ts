import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const getAlbumBySlug = orpcServerRootBase.core.getAlbumBySlug.handler(
  async ({ errors, input }) => {
    const { data: currentAlbumsListData } =
      await state.current.apis.peony.listAlbums({
        query: {
          limit: 1,
          where: {
            _status: { equals: "published" },
            slug: { equals: input.slug },
          },
        },
      });

    if (currentAlbumsListData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const [currentAlbum] = currentAlbumsListData.docs;

    if (currentAlbum !== undefined) return currentAlbum;

    const { data: previousAlbumsListData } =
      await state.current.apis.peony.listAlbums({
        query: {
          limit: 1,
          where: {
            _status: { equals: "published" },
            previousSlugs: { equals: input.slug },
          },
        },
      });

    if (previousAlbumsListData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const [previousAlbum] = previousAlbumsListData.docs;

    if (previousAlbum !== undefined) return previousAlbum;

    throw errors.NOT_FOUND();
  },
);
