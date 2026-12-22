export type ShowWidgetSchedule = {
  end: string;
  start: string;
};

export type ShowWidgetInput = {
  schedule: ShowWidgetSchedule;
  slug: string;
  url: string;
};
