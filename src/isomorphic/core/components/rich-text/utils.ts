import { constants } from "./constants";

export function getDocumentLink(collection: string, slug: string) {
  switch (collection) {
    case "albums":
      return { color: "ra-purple", href: `/albums/${slug}` };
    case "articles":
      return { color: "ra-orange", href: `/articles/${slug}` };
    case "members":
      return { color: "ra-pink", href: `/members/${slug}` };
    case "recordings":
      return { color: "ra-blue", href: `/recordings/${slug}` };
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
