import GetIcon from '../Icons/Icons.ts';

import './ToggleTheme.css';
import { saveToLocalStorage } from '../../utils/localStorage.ts';

export default function ToggleTheme() {
  let theme = (document.documentElement.dataset.theme || 'light') as 'light' | 'dark';

  const toggle = document.createElement('button');
  toggle.classList.add('button', 'toggle');
  const icon = GetIcon(theme);
  toggle.appendChild(icon);

  toggle.addEventListener('click', () => {
    if (theme === 'light') {
      theme = 'dark';
    } else {
      theme = 'light';
    }
    document.documentElement.dataset.theme = theme;
    saveToLocalStorage('theme', theme);
    toggle.replaceChildren(GetIcon(theme));
  });

  return toggle;
}
