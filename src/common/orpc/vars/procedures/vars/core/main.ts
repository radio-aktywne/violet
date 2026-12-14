import { getAbout } from "./vars/get-about";
import { getAlbumBySlug } from "./vars/get-album-by-slug";
import { getArticleBySlug } from "./vars/get-article-by-slug";
import { getContact } from "./vars/get-contact";
import { getMemberBySlug } from "./vars/get-member-by-slug";
import { getShowBySlug } from "./vars/get-show-by-slug";
import { listAlbums } from "./vars/list-albums";
import { listArticles } from "./vars/list-articles";
import { listAuthors } from "./vars/list-authors";
import { listHosts } from "./vars/list-hosts";
import { listMembers } from "./vars/list-members";
import { listPartners } from "./vars/list-partners";
import { listReviewers } from "./vars/list-reviewers";
import { listShows } from "./vars/list-shows";
import { listSocials } from "./vars/list-socials";

export const core = {
  getAbout: getAbout,
  getAlbumBySlug: getAlbumBySlug,
  getArticleBySlug: getArticleBySlug,
  getContact: getContact,
  getMemberBySlug: getMemberBySlug,
  getShowBySlug: getShowBySlug,
  listAlbums: listAlbums,
  listArticles: listArticles,
  listAuthors: listAuthors,
  listHosts: listHosts,
  listMembers: listMembers,
  listPartners: listPartners,
  listReviewers: listReviewers,
  listShows: listShows,
  listSocials: listSocials,
};
