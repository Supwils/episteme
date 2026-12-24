import { DomainHome } from "@/components/domain/DomainHome";
import { religionForm } from "@/components/landing/forms/religion";
import "@/components/landing/forms/religion.css";

export default function Page() {
  return <DomainHome domain="religion" form={religionForm} />;
}
