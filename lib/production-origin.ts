import { PRODUCTION_SITE_URL } from "./constants";

export function expectedProductionOrigin(setting: string | undefined): string | null {
  if (setting === undefined) return null;
  const origin = URL.parse(setting === "default" ? PRODUCTION_SITE_URL : setting);
  const hostname = origin?.hostname.replace(/\.$/, "");
  if (
    !origin ||
    origin.protocol !== "https:" ||
    origin.username ||
    origin.password ||
    origin.pathname !== "/" ||
    origin.search ||
    origin.hash ||
    !hostname?.includes(".") ||
    hostname.endsWith(".localhost") ||
    /^(?:127|0)(?:\.\d+){3}$/.test(hostname)
  ) {
    throw new Error(
      "Expected a public HTTPS production origin in EPISTEME_EXPECTED_PRODUCTION_ORIGIN"
    );
  }
  return origin.origin;
}

export function matchesProductionUrl(
  value: string | null,
  origin: string,
  pathname?: string
): boolean {
  const url = value && URL.parse(value);
  return Boolean(
    url &&
    url.origin === origin &&
    !url.username &&
    !url.password &&
    (pathname === undefined || (url.pathname === pathname && !url.search && !url.hash))
  );
}
