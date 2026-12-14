export type PagerInput = {
  getPageHref: (page: number) => string;
  page: number;
  pages: number;
};
