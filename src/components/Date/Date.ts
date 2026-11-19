import './Date.css';

export const createDate = (dateString: string): HTMLElement => {
  const container = document.createElement('div');
  container.className = 'date-container';

  const formattedDate = new Date(dateString).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  container.textContent = formattedDate;

  return container;
};
