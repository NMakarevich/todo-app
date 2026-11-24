import './MainPage.css';

export const createMainPage = (): HTMLElement => {
  const page = document.createElement('div');
  page.className = 'main-page';

  const title = document.createElement('h1');
  title.className = 'main-title';
  title.textContent = 'Todo App';

  const subtitle = document.createElement('p');
  subtitle.className = 'main-subtitle';
  subtitle.textContent =
    'Простое и удобное приложение для планирования задач и управления временем.';

  const aboutSection = document.createElement('section');
  aboutSection.className = 'main-section';

  const aboutTitle = document.createElement('h2');
  aboutTitle.textContent = 'О проекте';

  const aboutText = document.createElement('p');
  aboutText.textContent =
    'Это приложение помогает организовать повседневные дела. Создавайте задачи, отмечайте их выполнение и просматривайте расписание в удобном формате календаря. Все данные сохраняются локально в вашем браузере.';

  aboutSection.append(aboutTitle, aboutText);

  const teamSection = document.createElement('section');
  teamSection.className = 'main-section';

  const teamTitle = document.createElement('h2');
  teamTitle.textContent = 'Наша команда';

  const teamGrid = document.createElement('div');
  teamGrid.className = 'team-grid';

  const createMemberCard = (name: string, roles: string[], github: string) => {
    const card = document.createElement('div');
    card.className = 'member-card';

    const memberName = document.createElement('h3');
    memberName.textContent = name;

    const rolesList = document.createElement('ul');
    rolesList.className = 'member-roles';

    roles.forEach((role) => {
      const roleItem = document.createElement('li');
      roleItem.textContent = role;
      rolesList.append(roleItem);
    });

    const memberLink = document.createElement('a');
    memberLink.href = github;
    memberLink.target = '_blank';
    memberLink.rel = 'noreferrer';
    memberLink.className = 'github-link';
    memberLink.textContent = 'Профиль GitHub';

    card.append(memberName, rolesList, memberLink);
    return card;
  };

  teamGrid.append(
    createMemberCard(
      'Николай Макаревич',
      ['Инициализация проекта', 'Роутинг', 'LocalStorage', 'Страница задач', 'Тесты'],
      'https://github.com/NMakarevich'
    ),
    createMemberCard(
      'Марина Кашуба',
      ['Дизайн', 'Главная страница', 'Страница календаря', 'Навигация'],
      'https://github.com/marik98'
    )
  );

  teamSection.append(teamTitle, teamGrid);

  const startBtn = document.createElement('button');
  startBtn.className = 'start-btn';
  startBtn.textContent = 'Перейти к календарю';
  startBtn.addEventListener('click', () => {
    window.history.pushState({}, '', '/calendar');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

  page.append(title, subtitle, aboutSection, teamSection, startBtn);

  return page;
};
