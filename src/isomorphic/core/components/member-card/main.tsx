import { Text } from "@mantine/core";
import { Card } from "@radio-aktywne/ui";

import type { MemberCardInput } from "./types";

import { LocalizedLink } from "../../../routing/components/localized-link";
import { MemberCover } from "../member-cover";

export function MemberCard({ member }: MemberCardInput) {
  const photo = typeof member.photo === "object" ? member.photo : null;

  return (
    <Card
      component={LocalizedLink}
      cover={<MemberCover image={photo} />}
      href={`/members/${member.slug}`}
      size="lg"
      title={member.name}
    >
      {member.role && <Text variant="meta">{member.role}</Text>}
    </Card>
  );
}
