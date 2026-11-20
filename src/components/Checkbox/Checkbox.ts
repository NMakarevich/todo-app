import './Checkbox.css';

export default function Checkbox(id: string, labelText?: string, checked: boolean = false) {
  const checkbox = document.createElement('input');
  checkbox.classList.add('checkbox');
  checkbox.type = 'checkbox';
  checkbox.id = id;
  checkbox.checked = checked;

  const checkboxLabel = document.createElement('label');
  checkboxLabel.classList.add('checkbox-label');
  checkboxLabel.textContent = labelText ?? '';
  checkboxLabel.htmlFor = id;

  checkboxLabel.appendChild(checkbox);

  return checkboxLabel;
}
