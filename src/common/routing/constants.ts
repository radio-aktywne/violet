import { msg } from "@lingui/core/macro";

export const commonRoutingConstants = {
  routes: {
    "/": msg({ message: "/" }),
    "/articles": msg({ message: "/articles" }),
    "/articles/[slug]": msg({ message: "/articles/[slug]" }),
  },
} as const;
