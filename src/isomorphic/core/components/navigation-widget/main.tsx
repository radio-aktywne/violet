"use client";

import { msg } from "@lingui/core/macro";
import { NavLink } from "@mantine/core";

import type { NavigationWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { useDelocalizedPathname } from "../../../routing/hooks/use-delocalized-pathname";

export function NavigationWidget({}: NavigationWidgetInput) {
  const { localization } = useLocalization();
  const { pathname } = useDelocalizedPathname();

  return (
    <>
      <NavLink
        active={pathname.startsWith("/shows")}
        color="ra-red"
        component={LocalizedLink}
        href="/shows"
        label={localization.localize(msg({ message: "Shows" }))}
      />
      <NavLink
        active={pathname.startsWith("/schedule")}
        color="ra-red"
        component={LocalizedLink}
        href="/schedule"
        label={localization.localize(msg({ message: "Schedule" }))}
      />
      <NavLink
        active={pathname.startsWith("/recordings")}
        color="ra-blue"
        component={LocalizedLink}
        href="/recordings"
        label={localization.localize(msg({ message: "Recordings" }))}
      />
      <NavLink
        active={pathname.startsWith("/albums")}
        color="ra-purple"
        component={LocalizedLink}
        href="/albums"
        label={localization.localize(msg({ message: "Albums" }))}
      />
      <NavLink
        active={pathname.startsWith("/articles")}
        color="ra-orange"
        component={LocalizedLink}
        href="/articles"
        label={localization.localize(msg({ message: "Articles" }))}
      />
      <NavLink
        active={pathname.startsWith("/members")}
        color="ra-pink"
        component={LocalizedLink}
        href="/members"
        label={localization.localize(msg({ message: "Members" }))}
      />
      <NavLink
        active={pathname.startsWith("/about")}
        component={LocalizedLink}
        href="/about"
        label={localization.localize(msg({ message: "About us" }))}
      />
    </>
  );
}
