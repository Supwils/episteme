import { DomainHome } from "@/components/domain/DomainHome";
import { linguisticsForm } from "@/components/landing/forms/linguistics";
import "@/components/landing/forms/linguistics.css";

export default function LinguisticsPage() {
  return <DomainHome domain="linguistics" form={linguisticsForm} />;
}
