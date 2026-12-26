// Side- and top-hung opening example. No network, imports or dependencies.
// Table and interpolation from UK DfE, BB101 Discharge coefficient calculator.
// Contains public sector information licensed under the Open Government
// Licence v3.0. https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/
// https://www.gov.uk/government/publications/classvent-and-classcool-school-ventilation-design-tool
const bands = [
  [0.5, 0.060476254420400513, 0.61234177215189867],
  [1.0, 0.04783525932394319, 0.58860759493670878],
  [2.0, 0.040463549079287481, 0.56249999999999989],
  [Infinity, 0.038142063225713889, 0.54825949367088611]
];

/** Estimates in m² and m³/h at a maintained pressure difference.
 * kind = 'side' or 'top', degrees = 0 (ideal seal) or 10..90,
 * pressure in Pa. Net opening dimensions in metres and rho in kg/m³.
 * Geometry is a demonstration, not a specification for real hinges.
 */
export function estimate(kind, degrees, pressure = 0.6, width = 0.9, height = 1.2, rho = 1.2) {
  if (!['side','top'].includes(kind) ||
      ![degrees, pressure, width, height, rho].every(Number.isFinite) ||
      !(degrees === 0 || degrees >= 10 && degrees <= 90) ||
      pressure < 0 || Math.min(width, height, rho) <= 0) {
    throw new RangeError('Check kind, angle, pressure, dimensions and density');
  }
  const ratio = kind === 'side' ? height / width : width / height;
  const [, M, ceiling] = bands.find(([threshold]) => ratio < threshold);
  const coefficient = degrees === 0 ? 0 : -ceiling * Math.expm1(-M * degrees);
  const effectiveArea = width * height * coefficient;
  const volume = 3600 * effectiveArea * Math.sqrt(2 * pressure / rho);
  if (![ratio, coefficient, effectiveArea, volume].every(Number.isFinite)) {
    throw new RangeError('Dimensions or pressure are outside numeric range');
  }
  return {ratio, M, ceiling, coefficient, effectiveArea, volume};
}

export function fiveCases(pressure = 0.6) {
  const cases = [['side', 30], ['side', 60], ['side', 90], ['top', 0], ['top', 30]];
  return cases.map(([kind, angle]) => ({
    kind, angle, ...estimate(kind, angle, pressure)
  }));
}
