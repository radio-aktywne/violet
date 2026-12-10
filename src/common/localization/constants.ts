import dayjs from "dayjs";
import plDayjsData from "dayjs/locale/pl";
import { pl as plZodDataLoader } from "zod/locales";

import type { LocaleData, SupportedLocale } from "./types";

import * as plLinguiData from "./locales/pl.po";

// Reset dayjs to its default locale because importing locales mutates global state
dayjs.locale("en");

export const commonLocalizationConstants = {
  locales: {
    data: {
      pl: {
        dayjs: plDayjsData,
        lingui: plLinguiData,
        zod: plZodDataLoader(),
      },
    } satisfies { [Locale in SupportedLocale]: LocaleData },
    supported: ["pl"] satisfies SupportedLocale[],
  },
} as const;
