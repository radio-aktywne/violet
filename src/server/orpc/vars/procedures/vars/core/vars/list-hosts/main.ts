import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listHosts = orpcServerRootBase.core.listHosts.handler(
  async ({ errors }) => {
    const { data: listMembersData } =
      await state.current.apis.peony.listMembers({
        query: {
          depth: 0,
          limit: 0,
          sort: "name",
          where: {
            _status: { equals: "published" },
            "shows._status": { equals: "published" },
          },
        },
      });

    if (listMembersData === undefined) throw errors.INTERNAL_SERVER_ERROR();

    return listMembersData;
  },
);
