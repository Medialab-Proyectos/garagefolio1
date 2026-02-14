/**
 * Utility functions for consistent formatting that works in both SSR and client
 */

/**
 * Format a number with commas as thousand separators
 * This uses a consistent format regardless of locale to prevent hydration errors
 */
export function formatNumber(value: number): string {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

/**
 * Format a date as MM/DD/YYYY
 * This uses a consistent format regardless of locale to prevent hydration errors
 */
export function formatDate(date: string | Date): string {
  const d = new Date(date)
  const month = d.getMonth() + 1
  const day = d.getDate()
  const year = d.getFullYear()
  return `${month}/${day}/${year}`
}

/**
 * Format currency with $ symbol
 */
export function formatCurrency(value: number): string {
  return `$${formatNumber(value)}`
}
