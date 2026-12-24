import { DomainHome } from "@/components/domain/DomainHome";
import { medicineForm } from "@/components/landing/forms/medicine";
import "@/components/landing/forms/medicine.css";

export default function Page() {
  return <DomainHome domain="medicine" form={medicineForm} />;
}
