import type { I18n } from "@lingui/core";

export type DayjsLocaleData = typeof import("dayjs/locale/pl");

export type LinguiLocaleData = typeof import("./locales/pl.po");

export type ZodLocaleData = ReturnType<typeof import("zod/locales").pl>;

export type LocaleData = {
  dayjs: DayjsLocaleData;
  lingui: LinguiLocaleData;
  zod: ZodLocaleData;
};

export type Lingui = I18n;

export type SupportedLocale = "pl";
