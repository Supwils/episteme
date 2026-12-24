import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { DomainSectionList } from "@/components/domain/DomainSectionList";
import { getDomainConfig, getSectionConfig } from "@/lib/new-domains";

const sectionConfig = getSectionConfig("medicine", "public-health");
const domainConfig = getDomainConfig("medicine");

export const metadata: Metadata = {
  title: `${sectionConfig?.label ?? ""} — ${domainConfig?.label ?? ""} — Episteme · 格致`,
  description: sectionConfig?.description ?? "",
};

export default function MedicinePublicHealthPage() {
  return (
    <DomainSectionList
      domain="medicine"
      section="public-health"
      actions={
        <>
          <p className="text-fg-secondary w-full text-sm">
            三个实验室可以动手：观察服务链怎样逐级收缩，比较预算的不同排法，或者组合一套学校与社区服务。
          </p>
          <CatalogAction href="/medicine/mental-health-access">
            心理健康服务可及性实验室
          </CatalogAction>
          <CatalogAction href="/medicine/priority-setting">卫生预算优先排序实验室</CatalogAction>
          <CatalogAction href="/medicine/adolescent-service-lab">
            青少年学校与社区服务方案实验室
          </CatalogAction>
        </>
      }
    />
  );
}
