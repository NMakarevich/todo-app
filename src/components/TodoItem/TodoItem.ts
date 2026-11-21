import type { OnChangeTodo, TodoItemType } from './types.ts';
import Checkbox from '../Checkbox/Checkbox.ts';
import GetIcon from '../Icons/Icons.ts';
import Input from '../Input/Input.ts';

import './TodoItem.css';

export default function TodoItem(todoItem: TodoItemType, onChange: OnChangeTodo): HTMLElement {
  const { todo, isDone, id } = todoItem;
  const item = document.createElement('li');
  item.classList.add('todo-item');
  if (isDone) {
    item.classList.add('done');
  }

  item.dataset.id = id;

  const checkbox = Checkbox('', isDone);

  const inputWrapper = document.createElement('div');
  inputWrapper.classList.add('input-wrapper');

  const todoInput = Input();
  todoInput.classList.add('todo', 'read');
  todoInput.type = 'text';
  todoInput.value = todo;
  todoInput.disabled = true;

  inputWrapper.appendChild(todoInput);

  const editContainer = document.createElement('div');
  editContainer.classList.add('edit-container');

  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.classList.add('button-icon', 'edit');
  editButton.appendChild(GetIcon('edit'));

  const applyButton = document.createElement('button');
  applyButton.type = 'button';
  applyButton.classList.add('button-icon', 'hidden');
  applyButton.appendChild(GetIcon('check'));

  editContainer.append(editButton, applyButton);

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.classList.add('button-icon');
  deleteButton.appendChild(GetIcon('delete'));

  item.append(checkbox, inputWrapper, editContainer, deleteButton);

  function toggleEditMode() {
    todoInput.classList.toggle('read');
    editButton.classList.toggle('hidden');
    applyButton.classList.toggle('hidden');
    todoInput.disabled = !todoInput.disabled;
  }

  editButton.addEventListener('click', toggleEditMode);

  applyButton.addEventListener('click', () => {
    const value = todoInput.value;
    onChange({ type: 'update', todo: { id, isDone, todo: value } });
    toggleEditMode();
  });

  checkbox.addEventListener('change', (event: Event) => {
    const { target } = event;
    if (target instanceof HTMLInputElement) {
      if (target.checked) {
        item.classList.add('done');
      } else {
        item.classList.remove('done');
      }
      onChange({ type: 'update', todo: { id, isDone: target.checked, todo: todoInput.value } });
    }
  });

  deleteButton.addEventListener('click', () => {
    onChange({ type: 'delete', id });
  });

  return item;
}
