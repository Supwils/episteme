import { DomainHome } from "@/components/domain/DomainHome";
import { earthScienceForm } from "@/components/landing/forms/earth-science";
import "@/components/landing/forms/earth-science.css";

export default function Page() {
  return <DomainHome domain="earth-science" form={earthScienceForm} />;
}
