import { Text } from "@mantine/core";
import { Card } from "@radio-aktywne/ui";

import type { ArticleCardInput } from "./types";

import { dayjs } from "../../../../common/dates/vars/dayjs";
import { Hydrated } from "../../../generic/components/hydrated";
import { useLocalization } from "../../../localization/hooks/use-localization";
import { LocalizedLink } from "../../../routing/components/localized-link";
import { ArticleCover } from "../article-cover";

export function ArticleCard({ article }: ArticleCardInput) {
  const { localization } = useLocalization();

  const cover = typeof article.cover === "object" ? article.cover : null;

  return (
    <Card
      component={LocalizedLink}
      cover={<ArticleCover image={cover} />}
      href={`/articles/${article.slug}`}
      kicker={
        article.publishedAt && (
          <Hydrated
            fallback={
              <Text aria-hidden={true} opacity={0} variant="meta">
                {dayjs
                  .utc(article.publishedAt)
                  .locale(localization.locale)
                  .format("LL")}
              </Text>
            }
          >
            <Text variant="meta">
              {dayjs(article.publishedAt)
                .locale(localization.locale)
                .format("LL")}
            </Text>
          </Hydrated>
        )
      }
      title={article.title}
    >
      <Text lineClamp={2} size="lg">
        {article.lead}
      </Text>
    </Card>
  );
}
