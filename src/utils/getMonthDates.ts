export default function getMonthDates(
  year: number,
  month: number,
  outMonthFill: boolean = false
): Array<Date | string | null> {
  const firstDay = new Date(year, month - 1, 1).getDay();
  const lastDay = new Date(year, month, 0).getDay();
  const monthLength = new Date(year, month, 0).getDate();

  const fillBeforeCount = firstDay === 0 ? 6 : firstDay - 1;
  const fillAfterCount = lastDay === 0 ? 0 : 7 - lastDay;

  const datesBefore = [];
  for (let i = 1; i <= fillBeforeCount; i++) {
    if (!outMonthFill) {
      datesBefore.push(null);
    } else {
      const date = new Date(year, month - 1, i - fillBeforeCount).getDate();
      datesBefore.push(String(date));
    }
  }

  const datesAfter = [];
  for (let i = 1; i <= fillAfterCount; i++) {
    if (outMonthFill) {
      const date = new Date(year, month, i).getDate();
      datesAfter.push(String(date));
    }
  }

  const monthDates = [];
  for (let i = 1; i <= monthLength; i++) {
    monthDates.push(new Date(year, month - 1, i));
  }

  return [...datesBefore, ...monthDates, ...datesAfter];
}
