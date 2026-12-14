import { AboutUsReadSchema } from "../../../../../../../../common/apis/peony/schemas";
import { state } from "../../../../../../../state/vars/state";
import { orpcServerRootBase } from "../../../../../bases/root";

export const getAbout = orpcServerRootBase.core.getAbout.handler(
  async ({ errors }) => {
    const { data: getApiGlobalsAboutData } =
      await state.current.apis.peony.getApiGlobalsAbout();

    if (getApiGlobalsAboutData === undefined)
      throw errors.INTERNAL_SERVER_ERROR();

    const { data: about } = AboutUsReadSchema.options[0].safeParse(
      getApiGlobalsAboutData,
    );

    return { content: about?.content };
  },
);
