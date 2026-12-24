import { DomainHome } from "@/components/domain/DomainHome";
import { anthropologyForm } from "@/components/landing/forms/anthropology";
import "@/components/landing/forms/anthropology.css";

export default function Page() {
  return <DomainHome domain="anthropology" form={anthropologyForm} />;
}
