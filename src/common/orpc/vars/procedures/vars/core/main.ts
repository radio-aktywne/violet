import { getAlbumBySlug } from "./vars/get-album-by-slug";
import { getArticleBySlug } from "./vars/get-article-by-slug";
import { getMemberBySlug } from "./vars/get-member-by-slug";
import { getShowBySlug } from "./vars/get-show-by-slug";
import { listAlbums } from "./vars/list-albums";
import { listArticles } from "./vars/list-articles";
import { listAuthors } from "./vars/list-authors";
import { listHosts } from "./vars/list-hosts";
import { listMembers } from "./vars/list-members";
import { listReviewers } from "./vars/list-reviewers";
import { listShows } from "./vars/list-shows";
import { listSocials } from "./vars/list-socials";

export const core = {
  getAlbumBySlug: getAlbumBySlug,
  getArticleBySlug: getArticleBySlug,
  getMemberBySlug: getMemberBySlug,
  getShowBySlug: getShowBySlug,
  listAlbums: listAlbums,
  listArticles: listArticles,
  listAuthors: listAuthors,
  listHosts: listHosts,
  listMembers: listMembers,
  listReviewers: listReviewers,
  listShows: listShows,
  listSocials: listSocials,
};
