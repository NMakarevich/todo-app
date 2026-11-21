import './Badge.css';

export const createBadge = (count: number): HTMLElement => {
  const badge = document.createElement('span');
  badge.className = 'badge';
  badge.textContent = String(count);
  return badge;
};
