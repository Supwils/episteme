import { DomainHome } from "@/components/domain/DomainHome";
import { engineeringForm } from "@/components/landing/forms/engineering";
import "@/components/landing/forms/engineering.css";

export default function Page() {
  return <DomainHome domain="engineering" form={engineeringForm} />;
}
