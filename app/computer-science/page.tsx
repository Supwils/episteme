import { DomainHome } from "@/components/domain/DomainHome";
import { computerScienceForm } from "@/components/landing/forms/computer-science";
import "@/components/landing/forms/computer-science.css";

export default function Page() {
  return <DomainHome domain="computer-science" form={computerScienceForm} />;
}
