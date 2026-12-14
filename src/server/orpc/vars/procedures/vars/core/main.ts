import { getArticleBySlug } from "./vars/get-article-by-slug";
import { getMemberBySlug } from "./vars/get-member-by-slug";
import { getShowBySlug } from "./vars/get-show-by-slug";
import { listArticles } from "./vars/list-articles";
import { listAuthors } from "./vars/list-authors";
import { listHosts } from "./vars/list-hosts";
import { listMembers } from "./vars/list-members";
import { listShows } from "./vars/list-shows";
import { listSocials } from "./vars/list-socials";

export const core = {
  getArticleBySlug: getArticleBySlug,
  getMemberBySlug: getMemberBySlug,
  getShowBySlug: getShowBySlug,
  listArticles: listArticles,
  listAuthors: listAuthors,
  listHosts: listHosts,
  listMembers: listMembers,
  listShows: listShows,
  listSocials: listSocials,
};
