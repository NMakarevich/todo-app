import './Layout.css';
import ToggleTheme from '../ToggleTheme/ToggleTheme.ts';

export const createLayout = (): HTMLElement => {
  const layout = document.createElement('div');
  layout.className = 'app-layout';

  const header = document.createElement('header');
  header.className = 'app-header';

  const nav = document.createElement('nav');
  nav.className = 'app-header-nav';

  const linkMain = document.createElement('a');
  linkMain.href = '/';
  linkMain.textContent = 'Главная';
  linkMain.className = 'nav-link';

  const linkCalendar = document.createElement('a');
  linkCalendar.href = '/calendar';
  linkCalendar.textContent = 'Календарь';
  linkCalendar.className = 'nav-link';

  nav.append(linkMain, linkCalendar);

  const dateInfo = document.createElement('div');
  dateInfo.className = 'app-header-date';

  const updateClock = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    const timeStr = now.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    dateInfo.textContent = `${dateStr} | ${timeStr}`;
  };

  updateClock();
  setInterval(updateClock, 1000);

  header.append(nav, dateInfo, ToggleTheme());

  const main = document.createElement('main');
  main.className = 'app-main';

  const container = document.createElement('div');
  container.className = 'container';

  const outlet = document.createElement('div');
  outlet.id = 'outlet';

  container.append(outlet);
  main.append(container);

  const footer = document.createElement('footer');
  footer.className = 'app-footer';

  const createFooterLink = (href: string, text: string): HTMLAnchorElement => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = text;
    a.target = '_blank';
    a.rel = 'noreferrer';
    return a;
  };

  const yearSpan = document.createElement('span');
  yearSpan.className = 'app-footer-year';
  yearSpan.textContent = `\u00A9 ${new Date().getFullYear()}`;

  footer.append(
    createFooterLink('https://rs.school/', 'RS School'),
    createFooterLink('https://github.com/NMakarevich', 'NMakarevich'),
    createFooterLink('https://github.com/marik98', 'marik98'),
    yearSpan
  );

  layout.append(header, main, footer);

  return layout;
};
