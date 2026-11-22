import './TodoForm.css';
import Checkbox from '../Checkbox/Checkbox.ts';
import Input from '../Input/Input.ts';

const MIN_TODO_LENGTH = 5;
const MAX_TODO_LENGTH = 255;

export default function TodoForm(): HTMLFormElement {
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

  // Move event listener to TodoPage after creation page
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const todo = form['todo'] as HTMLInputElement;
    if (todo.value === '') {
      return;
    }

    const isDone = form['is-done'];
    console.log({ todo: todo.value, isDone: isDone.checked });
  });

  return form;
}
