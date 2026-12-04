import type { ReactNode } from "react";

// The fade is the site-wide [data-reveal] reveal (app/globals.css, driven by
// RevealObserver in the root ClientShell): server markup stays visible, and
// sections are hidden only once JavaScript has confirmed motion is allowed.
export function FadeInSection({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <section
      data-reveal=""
      className={className}
      style={delay > 0 ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </section>
  );
}
