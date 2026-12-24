import { DomainHome } from "@/components/domain/DomainHome";
import { lawForm } from "@/components/landing/forms/law";
import "@/components/landing/forms/law.css";

export default function Page() {
  return <DomainHome domain="law" form={lawForm} />;
}
