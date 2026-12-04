export const SOLAR_TEMPERATURE_K = 5772;
export const HR_LIMITS = {
  coolK: 2000,
  hotK: 40000,
  dimSolar: 1e-4,
  brightSolar: 1e6,
} as const;

export const RADIUS_GUIDES = [0.01, 0.1, 1, 10, 100, 1000] as const;

export function relativeLuminosity(temperatureK: number, radiusSolar: number): number {
  return radiusSolar ** 2 * (temperatureK / SOLAR_TEMPERATURE_K) ** 4;
}

export function equivalentRadius(temperatureK: number, luminositySolar: number): number {
  return Math.sqrt(luminositySolar) * (SOLAR_TEMPERATURE_K / temperatureK) ** 2;
}

export function hrPosition(temperatureK: number, luminositySolar: number) {
  return {
    x: Math.log(HR_LIMITS.hotK / temperatureK) / Math.log(HR_LIMITS.hotK / HR_LIMITS.coolK),
    y:
      Math.log(HR_LIMITS.brightSolar / luminositySolar) /
      Math.log(HR_LIMITS.brightSolar / HR_LIMITS.dimSolar),
  };
}

export function visibleRadiusGuide(radiusSolar: number) {
  const temperatureAt = (luminositySolar: number) =>
    SOLAR_TEMPERATURE_K * (luminositySolar / radiusSolar ** 2) ** 0.25;
  const hot = Math.min(HR_LIMITS.hotK, temperatureAt(HR_LIMITS.brightSolar));
  const cool = Math.max(HR_LIMITS.coolK, temperatureAt(HR_LIMITS.dimSolar));
  if (cool >= hot) return null;

  return {
    start: hrPosition(hot, relativeLuminosity(hot, radiusSolar)),
    end: hrPosition(cool, relativeLuminosity(cool, radiusSolar)),
  };
}
