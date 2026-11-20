import './Input.css';

export default function Input(): HTMLInputElement {
  const input = document.createElement('input');
  input.classList.add('input');

  return input;
}
