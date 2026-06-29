/**
 * Thai Buddhist Era (พ.ศ.) date helpers.
 *
 * Single source of truth for displaying dates across the system. The whole app
 * is Thai-only, so every user-facing date must be shown in Buddhist Era years
 * (Gregorian year + 543) using the dd/MM/yyyy pattern.
 *
 * Note: this is for DISPLAY only. Values sent to the API stay Gregorian
 * (see toApiDate / ReportService.formatDate).
 */

const BUDDHIST_OFFSET = 543;

/** Convert a Gregorian year to a Thai Buddhist Era year. */
export function toBuddhistYear(gregorianYear: number): number {
  return gregorianYear + BUDDHIST_OFFSET;
}

/**
 * Format a date as a Thai Buddhist Era string: dd/MM/yyyy (พ.ศ.).
 *
 * Accepts an API/ISO string (e.g. '2024-03-15') or a Date object. Returns '' for
 * empty input, or the original string if it cannot be parsed.
 *
 * String inputs are read in UTC to match API dates that arrive as UTC midnight,
 * while Date objects are read in local time (they already carry the user's zone),
 * so neither path can shift across a day boundary.
 */
export function formatThaiDate(value: string | Date | null | undefined): string {
  if (value === null || value === undefined || value === '') return '';

  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return typeof value === 'string' ? value : '';

  const useUtc = typeof value === 'string';
  const day = String(useUtc ? date.getUTCDate() : date.getDate()).padStart(2, '0');
  const month = String((useUtc ? date.getUTCMonth() : date.getMonth()) + 1).padStart(2, '0');
  const year = toBuddhistYear(useUtc ? date.getUTCFullYear() : date.getFullYear());

  return `${day}/${month}/${year}`;
}
