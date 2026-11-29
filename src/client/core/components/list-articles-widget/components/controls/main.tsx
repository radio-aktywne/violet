import { Group, Pagination } from "@mantine/core";
import { useCallback } from "react";

import type { ControlsInput } from "./types";

import { LocalizedLink } from "../../../../../../isomorphic/routing/components/localized-link";

export function Controls({ getPageHref, page, pages }: ControlsInput) {
  const getItemProps = useCallback(
    (page: number) => ({ component: LocalizedLink, href: getPageHref(page) }),
    [getPageHref],
  );

  return (
    <Pagination.Root getItemProps={getItemProps} total={pages} value={page}>
      <Group gap="xs" justify="center" wrap="nowrap">
        {page > 1 ? (
          <Pagination.Previous
            component={LocalizedLink}
            href={getPageHref(page - 1)}
          />
        ) : (
          <Pagination.Previous />
        )}
        <Pagination.Items />
        {page < pages ? (
          <Pagination.Next
            component={LocalizedLink}
            href={getPageHref(page + 1)}
          />
        ) : (
          <Pagination.Next />
        )}
      </Group>
    </Pagination.Root>
  );
}
