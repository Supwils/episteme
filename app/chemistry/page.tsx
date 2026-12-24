import { DomainHome } from "@/components/domain/DomainHome";
import { chemistryForm } from "@/components/landing/forms/chemistry";
import "@/components/landing/forms/chemistry.css";

export default function Page() {
  return <DomainHome domain="chemistry" form={chemistryForm} />;
}
