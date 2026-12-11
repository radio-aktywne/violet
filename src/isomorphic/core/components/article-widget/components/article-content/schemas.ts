import * as z from "zod";

import {
  ArticleSchema,
  ImageSchema,
} from "../../../../../../common/apis/peony/schemas";

export const Schemas = {
  Node: z.discriminatedUnion("type", [
    z.object({
      children: z.array(z.unknown()),
      fields: z.discriminatedUnion("linkType", [
        z.object({
          linkType: z.literal("custom"),
          newTab: z.boolean().optional(),
          url: z.string(),
        }),
        z.object({
          doc: z.object({
            value: z
              .object({ slug: ArticleSchema.shape.slug })
              .nullable()
              .catch(null),
          }),
          linkType: z.literal("internal"),
          newTab: z.boolean(),
        }),
      ]),
      type: z.enum(["autolink", "link"]),
    }),
    z.object({
      children: z.array(z.unknown()),
      tag: z.enum(["h1", "h2", "h3", "h4", "h5", "h6"]),
      type: z.literal("heading"),
    }),
    z.object({
      type: z.literal("horizontalrule"),
    }),
    z.object({
      type: z.literal("linebreak"),
    }),
    z.object({
      children: z.array(z.unknown()),
      tag: z.enum(["ol", "ul"]),
      type: z.literal("list"),
    }),
    z.object({
      children: z.array(z.unknown()),
      type: z.literal("listitem"),
      value: z.number(),
    }),
    z.object({
      children: z.array(z.unknown()),
      type: z.literal("paragraph"),
    }),
    z.object({
      children: z.array(z.unknown()),
      type: z.literal("quote"),
    }),
    z.object({
      format: z.number(),
      text: z.string(),
      type: z.literal("text"),
    }),
    z.object({
      fields: z.object({ caption: z.string().nullish() }).nullish(),
      type: z.literal("upload"),
      value: ImageSchema,
    }),
  ]),
};
