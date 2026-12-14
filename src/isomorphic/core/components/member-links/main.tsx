import { Text } from "@mantine/core";
import { Theme } from "@radio-aktywne/ui";
import { Fragment } from "react";

import type { MemberLinksInput } from "./types";

import { LocalizedLink } from "../../../routing/components/localized-link";

export function MemberLinks({ members }: MemberLinksInput) {
  return (
    <Theme component="span" theme={{ primaryColor: "ra-pink" }}>
      {members.map((member, index) => (
        <Fragment key={member.id}>
          {index > 0 && ", "}
          <Text
            component={LocalizedLink}
            href={`/members/${member.slug}`}
            inherit={true}
          >
            {member.name}
          </Text>
        </Fragment>
      ))}
    </Theme>
  );
}
