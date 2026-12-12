import type { ComponentProps, ReactNode } from "react";
import { ArticleLayout } from "@/components/ArticleLayout";
import { getArticlePlate } from "@/content/visual-reading";
import { ArticlePlateView } from "./ArticlePlateView";

type ArticleLayoutWithPlateProps = Omit<ComponentProps<typeof ArticleLayout>, "plate"> & {
  plateExperiment?: ReactNode;
};

export function ArticleLayoutWithPlate({
  plateExperiment,
  ...article
}: ArticleLayoutWithPlateProps) {
  return (
    <ArticleLayout
      {...article}
      plate={<RegisteredArticlePlate url={article.url} experiment={plateExperiment} />}
    />
  );
}

export function RegisteredArticlePlate({
  url,
  experiment,
}: {
  url: string;
  experiment?: ReactNode;
}) {
  const plate = getArticlePlate(url);
  return plate ? <ArticlePlateView plate={plate} experiment={experiment} /> : null;
}
