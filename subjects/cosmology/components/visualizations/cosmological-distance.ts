export const SPEED_OF_LIGHT_KM_S = 299_792.458;
export const MEGAPARSEC_KM = 3.085677581491367e19;
export const MAX_LAB_REDSHIFT = 8;
export const EXAMPLE_REDSHIFT = 2;
export const LAB_COSMOLOGY = { hubbleKmPerSecondPerMpc: 70, matterFraction: 0.3 } as const;

const JULIAN_GIGAYEAR_SECONDS = 365.25 * 86_400 * 1e9;
const PANELS = 160;

/** Flat matter–Λ model. Distances follow Hogg (1999), equations 15, 18, and 21. */
export function cosmologicalDistances(redshift: number) {
  const { hubbleKmPerSecondPerMpc: hubble, matterFraction } = LAB_COSMOLOGY;
  const step = redshift / PANELS;
  let distanceIntegral = 0;
  let timeIntegral = 0;

  for (let index = 0; index <= PANELS; index += 1) {
    const scale = 1 + index * step;
    const inverseExpansion = 1 / Math.sqrt(1 + matterFraction * (scale ** 3 - 1));
    const weight = index === 0 || index === PANELS ? 1 : index % 2 === 0 ? 2 : 4;
    distanceIntegral += weight * inverseExpansion;
    timeIntegral += (weight * inverseExpansion) / scale;
  }

  const comovingMpc = ((SPEED_OF_LIGHT_KM_S / hubble) * distanceIntegral * step) / 3;
  return {
    comovingMpc,
    luminosityMpc: (1 + redshift) * comovingMpc,
    angularDiameterMpc: comovingMpc / (1 + redshift),
    lookbackGyr: ((MEGAPARSEC_KM / hubble / JULIAN_GIGAYEAR_SECONDS) * timeIntegral * step) / 3,
  };
}
