import { getArticleBySlug } from "./vars/get-article-by-slug";
import { getMemberBySlug } from "./vars/get-member-by-slug";
import { listArticles } from "./vars/list-articles";
import { listAuthors } from "./vars/list-authors";
import { listMembers } from "./vars/list-members";
import { listSocials } from "./vars/list-socials";

export const core = {
  getArticleBySlug: getArticleBySlug,
  getMemberBySlug: getMemberBySlug,
  listArticles: listArticles,
  listAuthors: listAuthors,
  listMembers: listMembers,
  listSocials: listSocials,
};
