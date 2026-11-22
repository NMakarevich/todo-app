import type { Routes } from './utils/router/types.ts';
import { createCalendarPage } from './pages/CalendarPage/CalendarPage.ts';
import TodoPage from './components/TodoPage/TodoPage.ts';

export const routes: Routes = [
  {
    path: '',
    component: () => {
      const p = document.createElement('p');
      p.textContent = 'Главная страница';
      return p;
    },
  },
  {
    path: 'calendar',
    component: createCalendarPage,
  },
  {
    path: 'todos',
    component: TodoPage,
  },
];
