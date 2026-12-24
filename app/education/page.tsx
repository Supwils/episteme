import { DomainHome } from "@/components/domain/DomainHome";
import { educationForm } from "@/components/landing/forms/education";
import "@/components/landing/forms/education.css";

export default function Page() {
  return <DomainHome domain="education" form={educationForm} />;
}
