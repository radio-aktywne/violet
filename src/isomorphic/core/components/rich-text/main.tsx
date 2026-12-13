import { Anchor, Blockquote, Divider, List, Text } from "@mantine/core";
import { Theme } from "@radio-aktywne/ui";
import { Fragment } from "react";

import type { RichTextInput } from "./types";

import { LocalizedLink } from "../../../routing/components/localized-link";
import { FormattedText } from "./components/formatted-text";
import { RichTextImage } from "./components/rich-text-image";
import { constants } from "./constants";
import { Schemas } from "./schemas";
import { getDocumentLink, isSafeUrl } from "./utils";

export function RichText({ nodes }: RichTextInput) {
  return nodes.map((value, index) => {
    const { data: node } = Schemas.Node.safeParse(value);

    switch (node?.type) {
      case "autolink":
      case "link": {
        const children = <RichText nodes={node.children} />;
        const target = node.fields.newTab ? "_blank" : undefined;
        const rel = node.fields.newTab ? "noopener noreferrer" : undefined;

        if (node.fields.linkType === "internal") {
          const link =
            node.fields.doc.value &&
            getDocumentLink(
              node.fields.doc.relationTo,
              node.fields.doc.value.slug,
            );

          return link ? (
            <Theme
              component="span"
              key={index}
              theme={{ primaryColor: link.color }}
            >
              <Anchor
                component={LocalizedLink}
                href={link.href}
                inherit={true}
                rel={rel}
                target={target}
              >
                {children}
              </Anchor>
            </Theme>
          ) : (
            <Fragment key={index}>{children}</Fragment>
          );
        }

        return isSafeUrl(node.fields.url) ? (
          <Anchor
            href={node.fields.url}
            inherit={true}
            key={index}
            rel={rel}
            target={target}
          >
            {children}
          </Anchor>
        ) : (
          <Fragment key={index}>{children}</Fragment>
        );
      }
      case "heading":
        return (
          <Text
            component={node.tag}
            fw="bold"
            key={index}
            size={constants.sizes[node.tag]}
          >
            <RichText nodes={node.children} />
          </Text>
        );
      case "horizontalrule":
        return <Divider key={index} />;
      case "linebreak":
        return <br key={index} />;
      case "list":
        return (
          <List
            key={index}
            size="lg"
            type={node.tag === "ol" ? "ordered" : "unordered"}
            withPadding={true}
          >
            <RichText nodes={node.children} />
          </List>
        );
      case "listitem":
        return (
          <List.Item
            key={index}
            style={{
              listStyleType: node.children.some(
                (child) => Schemas.Node.safeParse(child).data?.type === "list",
              )
                ? "none"
                : undefined,
            }}
            value={node.value}
          >
            <RichText nodes={node.children} />
          </List.Item>
        );
      case "paragraph":
        return (
          <Text key={index} size="lg">
            {node.children.length > 0 ? (
              <RichText nodes={node.children} />
            ) : (
              <br />
            )}
          </Text>
        );
      case "quote":
        return (
          <Blockquote key={index}>
            <RichText nodes={node.children} />
          </Blockquote>
        );
      case "text":
        return (
          <FormattedText format={node.format} key={index} text={node.text} />
        );
      case "upload":
        return (
          <RichTextImage
            caption={node.fields?.caption ?? undefined}
            image={node.value}
            key={index}
          />
        );
      default:
        return null;
    }
  });
}
