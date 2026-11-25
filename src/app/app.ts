import { createLayout } from '../components/Layout/Layout.ts';
import routeMatcher from '../utils/router/routeMatcher.ts';
import { getFromLocalStorage } from '../utils/localStorage.ts';

import '../style.css';

export function app() {
  function init() {
    document.documentElement.dataset.theme = getFromLocalStorage('theme', 'light');
    document.body.appendChild(createLayout());
    routeMatcher();
  }

  return { init } as const;
}
