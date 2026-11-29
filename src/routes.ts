import type { Routes } from './utils/router/types.ts';
import { createMainPage } from './pages/MainPage/MainPage.ts';
import { createCalendarPage } from './pages/CalendarPage/CalendarPage.ts';
import TodoPage from './pages/TodoPage/TodoPage.ts';

export const routes: Routes = [
  {
    path: '',
    component: createMainPage,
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