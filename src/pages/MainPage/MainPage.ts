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
    'A simple and convenient application for planning your tasks and managing your time.';

  const aboutSection = document.createElement('section');
  aboutSection.className = 'main-section';

  const aboutTitle = document.createElement('h2');
  aboutTitle.textContent = 'About the Project';

  const aboutText = document.createElement('p');
  aboutText.textContent =
    'This application helps you organize your daily routine. Create tasks, track their completion, and view your schedule in a convenient calendar format. All data is stored locally in your browser.';

  aboutSection.append(aboutTitle, aboutText);

  const teamSection = document.createElement('section');
  teamSection.className = 'main-section';

  const teamTitle = document.createElement('h2');
  teamTitle.textContent = 'Our Team';

  const teamGrid = document.createElement('div');
  teamGrid.className = 'team-grid';

  const createMemberCard = (name: string, role: string, github: string) => {
    const card = document.createElement('div');
    card.className = 'member-card';

    const memberName = document.createElement('h3');
    memberName.textContent = name;

    const memberRole = document.createElement('p');
    memberRole.textContent = role;

    const memberLink = document.createElement('a');
    memberLink.href = github;
    memberLink.target = '_blank';
    memberLink.rel = 'noreferrer';
    memberLink.className = 'github-link';
    memberLink.textContent = 'GitHub Profile';

    card.append(memberName, memberRole, memberLink);
    return card;
  };

  teamGrid.append(
    createMemberCard('Nikolay Makarevich', 'Developer', 'https://github.com/NMakarevich'),
    createMemberCard('marik98', 'Developer', 'https://github.com/marik98')
  );

  teamSection.append(teamTitle, teamGrid);

  const startBtn = document.createElement('button');
  startBtn.className = 'start-btn';
  startBtn.textContent = 'Go to Calendar';
  startBtn.addEventListener('click', () => {
    window.history.pushState({}, '', '/calendar');
    window.dispatchEvent(new PopStateEvent('popstate'));
  });

  page.append(title, subtitle, aboutSection, teamSection, startBtn);

  return page;
};
