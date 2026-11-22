import './TodoForm.css';
import Checkbox from '../Checkbox/Checkbox.ts';
import Input from '../Input/Input.ts';
import type { OnSubmit } from './types.ts';

const MIN_TODO_LENGTH = 5;
const MAX_TODO_LENGTH = 128;

export default function TodoForm(onSubmit: OnSubmit): HTMLFormElement {
  const form = document.createElement('form');
  form.classList.add('todo-form');

  const input = Input();
  input.classList.add('todo-input');
  input.name = 'todo';
  input.placeholder = 'Введите задачу';
  input.minLength = MIN_TODO_LENGTH;
  input.maxLength = MAX_TODO_LENGTH;

  const [checkbox, checkboxLabel] = Checkbox('Задача выполнена');
  checkbox.name = 'is-done';

  const createTodoBtn = document.createElement('button');
  createTodoBtn.classList.add('button', 'todo-submit');
  createTodoBtn.type = 'submit';
  createTodoBtn.textContent = 'Добавить';

  form.append(input, checkboxLabel, createTodoBtn);

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (input.value === '') {
      return;
    }

    const isDone = checkbox.checked;
    const id = self.crypto.randomUUID();

    onSubmit({ todo: input.value, isDone, id });
    input.value = '';
    checkbox.checked = false;
  });

  return form;
}
