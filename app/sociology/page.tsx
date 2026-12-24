import { DomainHome } from "@/components/domain/DomainHome";
import { sociologyForm } from "@/components/landing/forms/sociology";
import "@/components/landing/forms/sociology.css";

export default function Page() {
  return <DomainHome domain="sociology" form={sociologyForm} />;
}
