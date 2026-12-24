import type { ReactNode } from "react";
import { cn } from "@/components/ui/utils/cn";
import { PageHeader } from "@/components/chrome/PageHeader";

/** An interactive tool with its explanation: one column under the shared header. */
export function ToolPage({
  domain,
  title,
  description,
  wide = false,
  children,
}: {
  domain: string;
  title: string;
  description?: ReactNode;
  /** For tools laid out side by side with their results. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14",
        wide ? "max-w-7xl" : "max-w-4xl"
      )}
    >
      <PageHeader domain={domain} title={title} description={description} />
      {children}
    </div>
  );
}
