import { msg, plural } from "@lingui/core/macro";
import { Text } from "@mantine/core";
import { Theme } from "@radio-aktywne/ui";
import { Fragment } from "react";

import type { ShowLinksInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";

export function ShowLinks({ href, limit, shows }: ShowLinksInput) {
  const { localization } = useLocalization();

  const visible = shows.slice(0, limit);
  const hidden = shows.length - visible.length;

  return (
    <Theme component="span" theme={{ primaryColor: "ra-red" }}>
      {visible.map((show, index) => (
        <Fragment key={show.id}>
          {index > 0 && ", "}
          <Text
            component={LocalizedLink}
            href={`/shows/${show.slug}`}
            inherit={true}
          >
            {show.title}
          </Text>
        </Fragment>
      ))}
      {hidden > 0 && href && (
        <>
          {` ${localization.localize(msg({ message: "and" }))} `}
          <Text component={LocalizedLink} href={href} inherit={true}>
            {localization.localize(
              msg({
                message: plural(hidden, {
                  one: "# more",
                  other: "# more",
                }),
              }),
            )}
          </Text>
        </>
      )}
    </Theme>
  );
}
