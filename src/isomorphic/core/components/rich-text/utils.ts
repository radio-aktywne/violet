import { constants } from "./constants";

export function getDocumentLink(collection: string, slug: string) {
  switch (collection) {
    case "articles":
      return { color: "ra-orange", href: `/articles/${slug}` };
    case "members":
      return { color: "ra-pink", href: `/members/${slug}` };
    case "shows":
      return { color: "ra-red", href: `/shows/${slug}` };
    default:
      return undefined;
  }
}

export function isSafeUrl(url: string) {
  try {
    const { protocol } = new URL(url);
    return constants.protocols.some((allowed) => allowed === protocol);
  } catch {
    return true;
  }
}
