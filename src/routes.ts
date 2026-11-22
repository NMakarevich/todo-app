import type { Routes } from './utils/router/types.ts';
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
    component: () => {
      const p = document.createElement('p');
      p.textContent = 'Календарь';
      return p;
    },
  },
  {
    path: 'todos',
    component: TodoPage,
  },
];
