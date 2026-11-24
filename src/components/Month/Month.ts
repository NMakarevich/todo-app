import { getFromLocalStorage } from '../../utils/localStorage.ts';
import { createDate } from '../Date/Date.ts';
import './Month.css';

export const getMonthData = (
  year: number,
  month: number
): { startOffset: number; daysInMonth: number } => {
  const firstDay = new Date(year, month - 1, 1);
  let startOffset = firstDay.getDay() - 1;
  if (startOffset === -1) {
    startOffset = 6;
  }
  const daysInMonth = new Date(year, month, 0).getDate();

  return { startOffset, daysInMonth };
};

export const createMonth = (year: number, month: number): HTMLElement => {
  const container = document.createElement('div');
  container.className = 'month-container';

  const headerRow = document.createElement('div');
  headerRow.className = 'month-header';

  const weekDays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  weekDays.forEach((day, index) => {
    const dayName = document.createElement('div');
    dayName.className = 'month-day-name';
    if (index >= 5) {
      dayName.classList.add('weekend-text');
    }
    dayName.textContent = day;
    headerRow.append(dayName);
  });

  container.append(headerRow);

  const grid = document.createElement('div');
  grid.className = 'month-grid';

  const { startOffset, daysInMonth } = getMonthData(year, month);
  const todos = getFromLocalStorage<Record<string, unknown[]>>('todos', {});

  for (let i = 0; i < startOffset; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'month-empty-cell';
    grid.append(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const currentDate = new Date(year, month - 1, day);
    const dateKey = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    const taskCount = todos && todos[dateKey] ? todos[dateKey].length : 0;

    const dateCell = createDate(currentDate, taskCount, (clickedDate) => {
      const selectedDateKey = `${clickedDate.getFullYear()}-${String(clickedDate.getMonth() + 1).padStart(2, '0')}-${String(clickedDate.getDate()).padStart(2, '0')}`;

      localStorage.setItem('selectedDate', selectedDateKey);

      window.history.pushState({}, '', '/todos');
      window.dispatchEvent(new PopStateEvent('popstate'));
    });

    grid.append(dateCell);
  }

  container.append(grid);
  return container;
};
