import { createLayout } from '../components/Layout/Layout.ts';
import routeMatcher from '../utils/router/routeMatcher.ts';

import '../style.css';

export function app() {
  function init() {
    document.body.appendChild(createLayout());
    routeMatcher();
  }

  return { init } as const;
}
