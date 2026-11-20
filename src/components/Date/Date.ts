import './Date.css';

export const createDate = (date: Date, taskCount: number): HTMLElement => {
  const cell = document.createElement('div');
  cell.className = 'month-day-cell';
  cell.textContent = String(date.getDate());

  const dayOfWeek = date.getDay();
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    cell.classList.add('weekend');
  }

  if (taskCount > 0) {
    cell.classList.add('has-todos');
  }

  return cell;
};
