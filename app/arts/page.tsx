import { DomainHome } from "@/components/domain/DomainHome";
import { artsForm } from "@/components/landing/forms/arts";
import "@/components/landing/forms/arts.css";

export default function Page() {
  return <DomainHome domain="arts" form={artsForm} />;
}
