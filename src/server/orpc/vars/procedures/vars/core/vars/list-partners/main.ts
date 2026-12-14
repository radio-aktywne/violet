import { SiteSettingsReadSchema } from "../../../../../../../../common/apis/peony/schemas";
import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const listPartners = orpcServerRootBase.core.listPartners.handler(
  async ({ errors }) => {
    const { data: getApiGlobalsSettingsData } =
      await state.current.apis.peony.getApiGlobalsSettings({
        query: { depth: 1 },
      });

    if (getApiGlobalsSettingsData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const { data: settings } = SiteSettingsReadSchema.options[0].safeParse(
      getApiGlobalsSettingsData,
    );

    return { partners: settings?.partners };
  },
);
