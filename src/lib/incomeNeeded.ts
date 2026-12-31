import { calculateMonthlyPaymentSemiAnnual } from "./mortgageMath";

export interface BenchmarkCity {
  slug: string;
  name: string;
  province: string;
  /** Illustrative benchmark reference price (CAD), editable by the user. */
  referencePrice: number;
  /** Illustrative effective annual residential property tax rate (decimal, e.g. 0.0072 = 0.72%). */
  propertyTaxRate: number;
  href: string;
}

/**
 * All 15 indexed Canadian city markets (matching INDEXED_CITY_SLUGS in indexedCities.mjs).
 * Reference prices are clearly labelled illustrative benchmarks for OSFI B-20 stress-test
 * income calculations, not live MLS sale-price scrapes.
 */
export const BENCHMARK_CITIES: BenchmarkCity[] = [
  { slug: "vancouver", name: "Vancouver", province: "BC", referencePrice: 1_180_000, propertyTaxRate: 0.0031, href: "/cities/vancouver/" },
  { slug: "toronto", name: "Toronto", province: "ON", referencePrice: 1_060_000, propertyTaxRate: 0.0072, href: "/cities/toronto/" },
  { slug: "mississauga", name: "Mississauga", province: "ON", referencePrice: 1_040_000, propertyTaxRate: 0.0089, href: "/cities/mississauga/" },
  { slug: "surrey", name: "Surrey", province: "BC", referencePrice: 1_010_000, propertyTaxRate: 0.0044, href: "/cities/surrey/" },
  { slug: "brampton", name: "Brampton", province: "ON", referencePrice: 970_000, propertyTaxRate: 0.0102, href: "/cities/brampton/" },
  { slug: "victoria", name: "Victoria", province: "BC", referencePrice: 880_000, propertyTaxRate: 0.0050, href: "/cities/victoria/" },
  { slug: "oshawa", name: "Oshawa", province: "ON", referencePrice: 810_000, propertyTaxRate: 0.0124, href: "/cities/oshawa/" },
  { slug: "hamilton", name: "Hamilton", province: "ON", referencePrice: 790_000, propertyTaxRate: 0.0121, href: "/cities/hamilton/" },
  { slug: "kitchener", name: "Kitchener", province: "ON", referencePrice: 750_000, propertyTaxRate: 0.0112, href: "/cities/kitchener/" },
  { slug: "ottawa", name: "Ottawa", province: "ON", referencePrice: 655_000, propertyTaxRate: 0.0115, href: "/cities/ottawa/" },
  { slug: "london", name: "London", province: "ON", referencePrice: 625_000, propertyTaxRate: 0.0135, href: "/cities/london/" },
  { slug: "calgary", name: "Calgary", province: "AB", referencePrice: 590_000, propertyTaxRate: 0.0066, href: "/cities/calgary/" },
  { slug: "montreal", name: "Montreal", province: "QC", referencePrice: 565_000, propertyTaxRate: 0.0079, href: "/cities/montreal/" },
  { slug: "edmonton", name: "Edmonton", province: "AB", referencePrice: 415_000, propertyTaxRate: 0.0097, href: "/cities/edmonton/" },
  { slug: "quebec-city", name: "Quebec City", province: "QC", referencePrice: 405_000, propertyTaxRate: 0.0085, href: "/cities/quebec-city/" },
];

export const OSFI_STRESS_TEST_FLOOR = 5.25;
export const OSFI_STRESS_TEST_BUFFER = 2.0;
export const DEFAULT_GDS_LIMIT = 0.39;
export const DEFAULT_MONTHLY_HEATING = 150;
export const INSURED_PRICE_CAP = 1_500_000;

/** Canadian federal minimum down payment (reflecting the $1.5M insured cap). */
export function minimumCanadianDownPayment(homePrice: number): number {
  const price = Math.max(0, homePrice);
  if (price >= INSURED_PRICE_CAP) return price * 0.2;
  if (price <= 500_000) return price * 0.05;
  return 500_000 * 0.05 + (price - 500_000) * 0.1;
}

/** Standard CMHC mortgage default insurance premium rate on the loan amount. */
export function cmhcPremiumRateForDownPayment(downPaymentFraction: number): number {
  if (downPaymentFraction >= 0.2) return 0;
  if (downPaymentFraction >= 0.15) return 0.028;
  if (downPaymentFraction >= 0.1) return 0.031;
  return 0.04;
}

export type DownPaymentMode = "minimum" | "twenty_percent";

export interface IncomeNeededInput {
  homePrice: number;
  contractRate: number;
  downPaymentMode: DownPaymentMode;
  amortizationYears?: number;
  propertyTaxRate?: number;
  monthlyHeating?: number;
  gdsLimit?: number;
}

export interface IncomeNeededResult {
  homePrice: number;
  downPayment: number;
  downPaymentPercent: number;
  isInsured: boolean;
  cmhcPremium: number;
  totalMortgage: number;
  contractRate: number;
  stressTestRate: number;
  amortizationYears: number;
  actualMonthlyPayment: number;
  qualifyingMonthlyPayment: number;
  monthlyPropertyTax: number;
  monthlyHeating: number;
  qualifyingMonthlyHousingCost: number;
  minimumAnnualIncome: number;
}

export function calculateIncomeNeeded(input: IncomeNeededInput): IncomeNeededResult {
  const homePrice = Math.max(0, input.homePrice);
  const downPayment =
    input.downPaymentMode === "twenty_percent"
      ? homePrice * 0.2
      : minimumCanadianDownPayment(homePrice);
  const downPaymentFraction = homePrice > 0 ? downPayment / homePrice : 0;
  const isInsured = homePrice < INSURED_PRICE_CAP && downPaymentFraction < 0.2;
  const baseLoan = Math.max(0, homePrice - downPayment);
  const cmhcPremium = isInsured ? baseLoan * cmhcPremiumRateForDownPayment(downPaymentFraction) : 0;
  const totalMortgage = baseLoan + cmhcPremium;

  // Insured mortgages default to 25 years (30 available for eligible FTHBs/new builds)
  const amortizationYears = Math.max(5, Math.min(30, input.amortizationYears ?? 25));
  const stressTestRate = Math.max(OSFI_STRESS_TEST_FLOOR, input.contractRate + OSFI_STRESS_TEST_BUFFER);

  const actualMonthlyPayment = calculateMonthlyPaymentSemiAnnual(
    totalMortgage,
    input.contractRate,
    amortizationYears,
  );
  const qualifyingMonthlyPayment = calculateMonthlyPaymentSemiAnnual(
    totalMortgage,
    stressTestRate,
    amortizationYears,
  );

  const taxRate = input.propertyTaxRate ?? 0.009;
  const monthlyPropertyTax = (homePrice * taxRate) / 12;
  const monthlyHeating = input.monthlyHeating ?? DEFAULT_MONTHLY_HEATING;
  const gdsLimit = input.gdsLimit ?? DEFAULT_GDS_LIMIT;

  const qualifyingMonthlyHousingCost =
    qualifyingMonthlyPayment + monthlyPropertyTax + monthlyHeating;
  const minimumAnnualIncome = gdsLimit > 0 ? (qualifyingMonthlyHousingCost / gdsLimit) * 12 : 0;

  return {
    homePrice,
    downPayment,
    downPaymentPercent: downPaymentFraction * 100,
    isInsured,
    cmhcPremium,
    totalMortgage,
    contractRate: input.contractRate,
    stressTestRate,
    amortizationYears,
    actualMonthlyPayment,
    qualifyingMonthlyPayment,
    monthlyPropertyTax,
    monthlyHeating,
    qualifyingMonthlyHousingCost,
    minimumAnnualIncome,
  };
}

export interface CityIncomeRow extends IncomeNeededResult {
  city: BenchmarkCity;
}

export function buildCityIncomeTable(params: {
  contractRate: number;
  downPaymentMode: DownPaymentMode;
  amortizationYears?: number;
}): CityIncomeRow[] {
  return BENCHMARK_CITIES.map((city) => ({
    city,
    ...calculateIncomeNeeded({
      homePrice: city.referencePrice,
      contractRate: params.contractRate,
      downPaymentMode: params.downPaymentMode,
      amortizationYears: params.amortizationYears,
      propertyTaxRate: city.propertyTaxRate,
    }),
  }));
}
