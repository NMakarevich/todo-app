import { getFromLocalStorage } from '../../utils/localStorage.ts';
import { createDate } from '../Date/Date.ts';
import type { TodoItemType } from '../TodoItem/types.ts'; // <-- Проверь правильность пути!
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

  // Указываем правильный тип, чтобы TypeScript помогал нам дальше
  const todos = getFromLocalStorage<Record<string, TodoItemType[]>>('todos', {});

  for (let i = 0; i < startOffset; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'month-empty-cell';
    grid.append(emptyCell);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const currentDate = new Date(year, month - 1, day);
    const dateKey = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

    // Та самая чистая строчка без "as", которую подтвердил напарник
    const tasks = todos && todos[dateKey] ? todos[dateKey] : [];

    const total = tasks.length;
    const completed = tasks.filter((t) => t.isDone).length;

    const dateCell = createDate(currentDate, { total, completed });

    grid.append(dateCell);
  }

  container.append(grid);
  return container;
};
