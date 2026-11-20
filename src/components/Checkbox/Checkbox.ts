import './Checkbox.css';

export default function Checkbox(labelText?: string, checked: boolean = false) {
  const checkbox = document.createElement('input');
  checkbox.classList.add('checkbox');
  checkbox.type = 'checkbox';
  checkbox.checked = checked;

  const checkboxLabel = document.createElement('label');
  checkboxLabel.classList.add('checkbox-label');
  checkboxLabel.textContent = labelText ?? '';

  checkboxLabel.appendChild(checkbox);

  return labelText ? checkboxLabel : checkbox;
}
