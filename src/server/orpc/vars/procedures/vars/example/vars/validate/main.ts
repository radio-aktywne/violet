import { msg } from "@lingui/core/macro";

import { getLocalization } from "../../../../../../../localization/lib/get-localization";
import { orpcServerRootBase } from "../../../../../bases/root";
import { localeMiddleware } from "../../../../../middleware/locale";

export const validate = orpcServerRootBase.example.validate
  .use(localeMiddleware)
  .handler(async ({ context, input }) => {
    const { localization } = getLocalization({
      locale: context.localeMiddleware.locale,
    });

    return {
      message: localization.localize(
        msg({
          message:
            "Why did the chicken cross the road? To get to the other side.",
        }),
      ),
      value: input.value,
    };
  });
