import './Date.css';
import { createBadge } from '../Badge/Badge.ts';

export const createDate = (date: Date, taskCount: number): HTMLElement => {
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

  cell.addEventListener('click', () => {
    const selectedDateKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    localStorage.setItem('selectedDate', selectedDateKey);
    window.history.pushState({}, '', '/todos');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

  return cell;
};
