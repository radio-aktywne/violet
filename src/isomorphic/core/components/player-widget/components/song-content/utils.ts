import { dayjs } from "../../../../../../common/dates/vars/dayjs";

export function formatTime(seconds: number) {
  const duration = dayjs.duration(seconds, "seconds");

  return duration.format(duration.asHours() >= 1 ? "H:mm:ss" : "m:ss");
}
