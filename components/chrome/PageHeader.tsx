import type { ReactNode } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import { cn } from "@/components/ui/utils/cn";
import { subjectTrail } from "@/lib/subject-trail";
import { PAGE_LEDE_CLASS, PAGE_TITLE_CLASS } from "./page-frame";

/**
 * Trail, title, one paragraph, optional tool links. Every subject index page
 * starts with this, whether a catalogue or an interactive view follows. Pages
 * outside the 22 subjects have no trail and use the class names above.
 */
export function PageHeader({
  domain,
  title,
  description,
  actions,
  mark,
  className,
}: {
  domain: string;
  title: string;
  description?: ReactNode;
  /** Related tools as <CatalogAction> links. */
  actions?: ReactNode;
  /** The section's drawing (article/forms/marks), beside the title. */
  mark?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("mb-7", className)}>
      {/* On a phone the subject header already names the subject and the section. */}
      <Breadcrumb
        className="max-sm:hidden"
        items={subjectTrail(domain, { label: title, href: "" })}
      />
      {mark && (
        <div className="subject-mark" aria-hidden="true">
          {mark}
        </div>
      )}
      <h1 className={PAGE_TITLE_CLASS}>{title}</h1>
      {description && <p className={PAGE_LEDE_CLASS}>{description}</p>}
      {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}
