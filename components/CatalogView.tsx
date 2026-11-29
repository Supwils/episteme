"use client";

import { useEffect, useState } from "react";

/** Both presentations use the same list of links. CSS handles the switch even
 * before hydration; the URL preserves it when the reader returns from a link. */
export function CatalogView({
  id,
  label,
  full,
  compact,
  className,
}: {
  id: string;
  label: string;
  full: string;
  compact: string;
  className: string;
}) {
  const [isCompact, setCompact] = useState(false);

  useEffect(() => {
    const restore = () => setCompact(new URLSearchParams(location.search).get("view") === "index");
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function choose(index: boolean) {
    setCompact(index);
    const url = new URL(window.location.href);
    if (index) url.searchParams.set("view", "index");
    else url.searchParams.delete("view");
    window.history.replaceState(null, "", url);
  }

  return (
    <fieldset className={className}>
      <legend className="sr-only">{label}</legend>
      <label>
        <input
          type="radio"
          name={`${id}-view`}
          value="full"
          checked={!isCompact}
          onChange={() => choose(false)}
        />
        {full}
      </label>
      <label>
        <input
          id={`${id}-compact`}
          type="radio"
          name={`${id}-view`}
          value="compact"
          checked={isCompact}
          onChange={() => choose(true)}
        />
        {compact}
      </label>
    </fieldset>
  );
}
