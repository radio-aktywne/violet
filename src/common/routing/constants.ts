import { msg } from "@lingui/core/macro";

export const commonRoutingConstants = {
  routes: {
    "/": msg({ message: "/" }),
    "/articles": msg({ message: "/articles" }),
    "/articles/[slug]": msg({ message: "/articles/[slug]" }),
    "/members": msg({ message: "/members" }),
    "/members/[slug]": msg({ message: "/members/[slug]" }),
  },
} as const;
