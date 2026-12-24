import { DomainHome } from "@/components/domain/DomainHome";
import { politicalScienceForm } from "@/components/landing/forms/political-science";
import "@/components/landing/forms/political-science.css";

export default function Page() {
  return <DomainHome domain="political-science" form={politicalScienceForm} />;
}
