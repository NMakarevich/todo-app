import './Date.css';
import { createBadge } from '../Badge/Badge.ts';

export const createDate = (
  date: Date,
  taskCount: number,
  onDateClick?: (date: Date) => void
): HTMLElement => {
  const cell = document.createElement('div');
  cell.className = 'month-day-cell';

  const dayNumber = document.createElement('span');
  dayNumber.className = 'day-number';
  dayNumber.textContent = String(date.getDate());
  cell.append(dayNumber);

  const dayOfWeek = date.getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    cell.classList.add('weekend');
  }

  if (taskCount > 0) {
    cell.classList.add('has-todos');
    const badge = createBadge(taskCount);
    cell.append(badge);
  }

  if (onDateClick) {
    cell.addEventListener('click', () => onDateClick(date));
  }

  return cell;
};
