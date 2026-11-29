import './Input.css';

export default function Input(): HTMLInputElement {
  const input = document.createElement('input');
  input.classList.add('input');

  input.addEventListener('input', () => {
    if (input.validity.valid) {
      input.classList.remove('invalid');
    } else {
      input.classList.add('invalid');
    }
  });

  return input;
}
