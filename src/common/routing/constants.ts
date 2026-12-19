import { msg } from "@lingui/core/macro";

export const commonRoutingConstants = {
  routes: {
    "/": msg({ message: "/" }),
    "/about": msg({ message: "/about" }),
    "/albums": msg({ message: "/albums" }),
    "/albums/[slug]": msg({ message: "/albums/[slug]" }),
    "/articles": msg({ message: "/articles" }),
    "/articles/[slug]": msg({ message: "/articles/[slug]" }),
    "/members": msg({ message: "/members" }),
    "/members/[slug]": msg({ message: "/members/[slug]" }),
    "/recordings": msg({ message: "/recordings" }),
    "/recordings/[slug]": msg({ message: "/recordings/[slug]" }),
    "/schedule": msg({ message: "/schedule" }),
    "/shows": msg({ message: "/shows" }),
    "/shows/[slug]": msg({ message: "/shows/[slug]" }),
  },
} as const;
