import { Anchor, Blockquote, Divider, List, Text } from "@mantine/core";
import { Fragment } from "react";

import type { ArticleContentInput } from "./types";

import { LocalizedLink } from "../../../../../routing/components/localized-link";
import { ArticleImage } from "../article-image";
import { FormattedText } from "./components/formatted-text";
import { constants } from "./constants";
import { Schemas } from "./schemas";
import { isSafeUrl } from "./utils";

export function ArticleContent({ nodes }: ArticleContentInput) {
  return nodes.map((value, index) => {
    const { data: node } = Schemas.Node.safeParse(value);

    switch (node?.type) {
      case "autolink":
      case "link": {
        const children = <ArticleContent nodes={node.children} />;
        const target = node.fields.newTab ? "_blank" : undefined;
        const rel = node.fields.newTab ? "noopener noreferrer" : undefined;

        if (node.fields.linkType === "internal")
          return node.fields.doc.value ? (
            <Anchor
              component={LocalizedLink}
              href={`/articles/${node.fields.doc.value.slug}`}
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
            <ArticleContent nodes={node.children} />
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
            <ArticleContent nodes={node.children} />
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
            <ArticleContent nodes={node.children} />
          </List.Item>
        );
      case "paragraph":
        return (
          <Text key={index} size="lg">
            {node.children.length > 0 ? (
              <ArticleContent nodes={node.children} />
            ) : (
              <br />
            )}
          </Text>
        );
      case "quote":
        return (
          <Blockquote key={index}>
            <ArticleContent nodes={node.children} />
          </Blockquote>
        );
      case "text":
        return (
          <FormattedText format={node.format} key={index} text={node.text} />
        );
      case "upload":
        return (
          <ArticleImage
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
