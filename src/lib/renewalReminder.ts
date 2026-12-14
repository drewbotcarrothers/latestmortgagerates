export interface RenewalWindow {
  renewalDateIso: string;
  shopStartDateIso: string;
  shopStartFormatted: string;
  renewalFormatted: string;
  daysUntilShopWindow: number;
  windowAlreadyOpen: boolean;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function formatUtcDate(date: Date): string {
  return `${MONTH_NAMES[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * Given a target renewal year and 1-indexed month (1..12), computes the exact
 * 120-day Canadian mortgage rate-hold shopping start date.
 */
export function computeRenewalWindow(
  renewalYear: number,
  renewalMonth1Based: number,
  referenceDate: Date = new Date()
): RenewalWindow {
  const safeMonth = Math.min(12, Math.max(1, Math.round(renewalMonth1Based)));
  const renewalDate = new Date(Date.UTC(renewalYear, safeMonth - 1, 1));
  const shopStartDate = new Date(renewalDate.getTime() - 120 * 24 * 60 * 60 * 1000);

  const todayUtc = Date.UTC(
    referenceDate.getUTCFullYear(),
    referenceDate.getUTCMonth(),
    referenceDate.getUTCDate()
  );
  const diffDays = Math.ceil((shopStartDate.getTime() - todayUtc) / (24 * 60 * 60 * 1000));

  return {
    renewalDateIso: toIsoDate(renewalDate),
    shopStartDateIso: toIsoDate(shopStartDate),
    shopStartFormatted: formatUtcDate(shopStartDate),
    renewalFormatted: `${MONTH_NAMES[renewalDate.getUTCMonth()]} ${renewalDate.getUTCFullYear()}`,
    daysUntilShopWindow: Math.max(0, diffDays),
    windowAlreadyOpen: diffDays <= 0,
  };
}

/** Builds a standards-compliant RFC 5545 .ics calendar event for the 120-day rate-hold date. */
export function buildRenewalIcs(input: {
  renewalYear: number;
  renewalMonth1Based: number;
  targetRate?: string;
}): string {
  const win = computeRenewalWindow(input.renewalYear, input.renewalMonth1Based);
  const dtStart = win.shopStartDateIso.replace(/-/g, "");
  const nextDay = new Date(`${win.shopStartDateIso}T00:00:00Z`);
  nextDay.setUTCDate(nextDay.getUTCDate() + 1);
  const dtEnd = toIsoDate(nextDay).replace(/-/g, "");
  const targetNote = input.targetRate?.trim()
    ? ` Target rate to beat: ${input.targetRate.trim()}%.`
    : "";

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LatestMortgageRates.ca//120-Day Renewal Reminder//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:renewal-${dtStart}@latestmortgagerates.ca`,
    `DTSTART;VALUE=DATE:${dtStart}`,
    `DTEND;VALUE=DATE:${dtEnd}`,
    `SUMMARY:Start Shopping Your ${win.renewalFormatted} Mortgage Renewal (120-Day Rate Hold Opens)`,
    `DESCRIPTION:Your 120-day rate-hold shopping window for your ${win.renewalFormatted} Canadian mortgage renewal is now open.${targetNote} Compare live renewal rates at https://latestmortgagerates.ca/rates/renewal/ and grade your bank's letter at https://latestmortgagerates.ca/tools/renewal-offer-checker/`,
    "URL:https://latestmortgagerates.ca/rates/renewal/",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return `${lines.join("\r\n")}\r\n`;
}
