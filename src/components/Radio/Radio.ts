import type { RadioParams } from './types.ts';

import './Radio.css';

export function RadioButton(params: RadioParams) {
  const { checked, id, label, name } = params;
  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.classList.add('radio');
  radio.id = id;
  radio.name = name;

  const radioLabel = document.createElement('label');
  radioLabel.classList.add('radio-label');
  radioLabel.htmlFor = id;
  radio.checked = !!checked;
  radioLabel.textContent = label;
  radioLabel.append(radio);

  return [radio, radioLabel] as const;
}
