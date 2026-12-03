// Base Reference Date as requested: Nov 23, 2026
export const TODAY = new Date(2026, 10, 23, 0, 0, 0); // Month 10 = November in JS Date

export function calculateDaysLeft(trip) {
  if (!trip) return '0d';

  let targetDate = null;

  // 1. If explicit startDate is provided (e.g. '2026-11-26')
  if (trip.startDate) {
    targetDate = new Date(trip.startDate);
  } else if (trip.date) {
    // 2. Try parsing standard strings like 'Nov 26 - Dec 3, 2026' or 'Dec 5 - Dec 12, 2026'
    try {
      const parts = trip.date.split('-');
      const startPart = parts[0].trim(); // e.g. "Nov 26" or "Oct 12"
      
      // Look for year at the end of the date string
      const yearMatch = trip.date.match(/\b(20\d\d)\b/);
      const year = yearMatch ? yearMatch[1] : '2026';

      // If startPart does not contain the year, append it
      const dateToParse = startPart.includes(year) ? startPart : `${startPart}, ${year}`;
      const parsed = new Date(dateToParse);
      
      if (!isNaN(parsed.getTime())) {
        targetDate = parsed;
      }
    } catch (e) {
      // Fallback
    }
  }

  if (!targetDate || isNaN(targetDate.getTime())) {
    return trip.daysLeft || 'Upcoming';
  }

  // Calculate difference in whole days from Nov 23, 2026
  const diffTime = targetDate.setHours(0, 0, 0, 0) - TODAY.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    return `${diffDays}d`;
  } else if (diffDays === 0) {
    return 'Today';
  } else {
    return 'Active';
  }
}
