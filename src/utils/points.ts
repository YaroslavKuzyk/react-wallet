export function calculateDailyPoints(date: Date = new Date()): string {
  const dayOfSeason = getDayOfSeason(date);

  if (dayOfSeason === 1) {
    return '2';
  }

  if (dayOfSeason === 2) {
    return '3';
  }

  let prevPrevPoints = 2;
  let prevPoints = 3;
  let currentPoints = 0;

  for (let day = 3; day <= dayOfSeason; day++) {
    currentPoints = (prevPoints * 1.1) + (prevPrevPoints * 0.6);
    prevPrevPoints = prevPoints;
    prevPoints = currentPoints;
  }

  const rounded = Math.round(currentPoints);

  if (rounded >= 1000) {
    return `${Math.round(rounded / 1000)}K`;
  }

  return rounded.toString();
}

function getDayOfSeason(date: Date): number {
  const month = date.getMonth();
  const day = date.getDate();

  if (month >= 8 && month <= 10) {
    if (month === 8) return day;
    if (month === 9) return 30 + day;
    return 61 + day;
  } else if (month === 11 || month <= 1) {
    if (month === 11) return day;
    if (month === 0) return 31 + day;
    return 62 + day;
  } else if (month >= 2 && month <= 4) {
    if (month === 2) return day;
    if (month === 3) return 31 + day;
    return 61 + day;
  } else {
    if (month === 5) return day;
    if (month === 6) return 30 + day;
    return 61 + day;
  }
}
