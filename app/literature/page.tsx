import { DomainHome } from "@/components/domain/DomainHome";
import { literatureForm } from "@/components/landing/forms/literature";
import "@/components/landing/forms/literature.css";

export default function Page() {
  return <DomainHome domain="literature" form={literatureForm} />;
}
