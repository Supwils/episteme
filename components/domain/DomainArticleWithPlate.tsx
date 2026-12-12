import type { ComponentProps, ReactNode } from "react";
import { RegisteredArticlePlate } from "@/components/article-visuals/ArticleLayoutWithPlate";
import { DomainArticle } from "./DomainArticle";

type DomainArticleWithPlateProps = Omit<ComponentProps<typeof DomainArticle>, "renderPlate"> & {
  plateExperiment?: ReactNode;
};

export function DomainArticleWithPlate({
  plateExperiment,
  ...article
}: DomainArticleWithPlateProps) {
  return (
    <DomainArticle
      {...article}
      renderPlate={(url) => <RegisteredArticlePlate url={url} experiment={plateExperiment} />}
    />
  );
}
