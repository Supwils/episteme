import { EXAMPLE_REDSHIFT, MAX_LAB_REDSHIFT } from "./cosmological-distance";

export type DistanceMode = "angular" | "comoving" | "luminosity";
type RedshiftLabState = { redshift: number; mode: DistanceMode };

export const DEFAULT_REDSHIFT_LAB_STATE: RedshiftLabState = {
  redshift: EXAMPLE_REDSHIFT,
  mode: "angular",
};

export function readRedshiftLabState(params: URLSearchParams): RedshiftLabState {
  const rawZ = params.get("z");
  const z = rawZ && /^\d(?:\.\d{1,2})?$/.test(rawZ) ? Number(rawZ) : NaN;
  const distance = params.get("distance");
  return {
    redshift: z >= 0 && z <= MAX_LAB_REDSHIFT ? z : DEFAULT_REDSHIFT_LAB_STATE.redshift,
    mode: distance === "comoving" || distance === "luminosity" ? distance : "angular",
  };
}

export function buildRedshiftLabUrl(href: string, { redshift, mode }: RedshiftLabState): URL {
  const url = new URL(href);
  url.searchParams.set("z", String(redshift));
  url.searchParams.set("distance", mode);
  url.hash = "redshift-distances";
  return url;
}
