import type { ComponentPropsWithoutRef } from "react";
import { DomainFooter } from "./DomainFooter";
import { DomainHeader } from "./DomainHeader";

/**
 * The frame around every subject page: shared header, skip target and footer.
 * A subject's layout only decides its theme root (`className`) and stylesheets.
 */
export function DomainShell({
  subject,
  children,
  ...root
}: { subject: string } & ComponentPropsWithoutRef<"div">) {
  return (
    <div {...root}>
      <DomainHeader subject={subject} />
      <div data-skip-target tabIndex={-1} className="focus:outline-none">
        {children}
      </div>
      <DomainFooter subject={subject} />
    </div>
  );
}
