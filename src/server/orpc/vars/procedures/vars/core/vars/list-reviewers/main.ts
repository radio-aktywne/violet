import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listReviewers = orpcServerRootBase.core.listReviewers.handler(
  async ({ errors }) => {
    const { data: listMembersData } =
      await state.current.apis.peony.listMembers({
        query: {
          depth: 0,
          limit: 0,
          sort: "name",
          where: {
            _status: { equals: "published" },
            "albums._status": { equals: "published" },
          },
        },
      });

    if (listMembersData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listMembersData;
  },
);
