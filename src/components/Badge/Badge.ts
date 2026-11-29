import './Badge.css';

export const createBadge = (completed: number, total: number): HTMLElement => {
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = `${completed}/${total}`;

  if (completed === total) {
    badge.classList.add('badge-success');
  } else {
    badge.classList.add('badge-danger');
  }

  return badge;
};
