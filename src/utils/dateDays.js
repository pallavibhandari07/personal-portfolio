// Date of birth encoded internally for age-in-days calculation (not displayed publicly)
const DOB_UTC_MS = Date.UTC(2007, 8, 12); // 12 September 2007
const MS_PER_DAY = 86_400_000;

/**
 * Computes exact whole calendar days lived using date-only UTC arithmetic
 * so local timezones or daylight saving transitions never cause off-by-one errors.
 */
export function getDaysSinceBirth(referenceDate = new Date()) {
  const todayUtcMs = Date.UTC(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );
  return Math.max(0, Math.floor((todayUtcMs - DOB_UTC_MS) / MS_PER_DAY));
}

export function formatDaysCount(days) {
  return days.toLocaleString("en-US");
}
