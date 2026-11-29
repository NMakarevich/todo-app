import './Selects.css';

export interface SelectOption {
  value: string;
  label: string;
}

export const createSelect = (
  options: SelectOption[],
  defaultLabel: string,
  onChange: (value: string) => void
): HTMLElement => {
  const select = document.createElement('select');
  select.className = 'custom-select';

  const placeholderOption = document.createElement('option');
  placeholderOption.value = '';
  placeholderOption.disabled = true;
  placeholderOption.selected = true;
  placeholderOption.textContent = defaultLabel;
  select.append(placeholderOption);

  options.forEach((opt) => {
    const optionEl = document.createElement('option');
    optionEl.value = opt.value;
    optionEl.textContent = opt.label;
    select.append(optionEl);
  });

  select.addEventListener('change', (e) => {
    const target = e.target as HTMLSelectElement;
    onChange(target.value);
  });

  return select;
};
