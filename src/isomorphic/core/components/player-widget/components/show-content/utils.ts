import type { PlaybackTiming } from "../../../../../../common/playback/types";

import { dayjs } from "../../../../../../common/dates/vars/dayjs";

export function formatTiming(timing: PlaybackTiming, locale: string) {
  const start = dayjs.unix(timing.start).locale(locale);
  const end = dayjs.unix(timing.end).locale(locale);

  const format = end.isSame(start, "day") ? "LT" : "dd LT";

  return `${start.format(format)} – ${end.format(format)}`;
}
