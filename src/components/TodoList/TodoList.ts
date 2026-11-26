import type { ChangeType, TodoItemType } from '../TodoItem/types.ts';
import TodoItem from '../TodoItem/TodoItem.ts';

import './TodoList.css';
import { RadioButton } from '../Radio/Radio.ts';
import Input from '../Input/Input.ts';
import type { ReturnTodoList, UpdateLocalStorage } from './types.ts';

export default function TodoList(
  todos: TodoItemType[],
  updateLocalStorage: UpdateLocalStorage
): ReturnTodoList {
  let copyTodos = [...todos];
  const todosContainer = document.createElement('div');
  todosContainer.classList.add('todos');

  const controls = document.createElement('div');
  controls.classList.add('controls');

  const radioFilters = document.createElement('div');
  radioFilters.classList.add('radio-filters');

  const [radioAll, radioAllLabel] = RadioButton({
    name: 'todo-radio',
    id: 'all',
    label: 'Все',
    checked: true,
  });
  const [radioIncompleted, radioIncompletedLabel] = RadioButton({
    name: 'todo-radio',
    id: 'incompleted',
    label: 'Невыполненные',
  });
  const [radioCompleted, radioCompletedLabel] = RadioButton({
    name: 'todo-radio',
    id: 'completed',
    label: 'Выполненные',
  });

  radioFilters.append(radioAllLabel, radioIncompletedLabel, radioCompletedLabel);

  const filterInput = Input();
  filterInput.type = 'text';
  filterInput.placeholder = 'Поиск среди задач';

  controls.append(radioFilters, filterInput);

  const incompletedContainer = document.createElement('div');
  incompletedContainer.classList.add('todos-container');

  const incompletedTodosHeading = document.createElement('h2');
  incompletedTodosHeading.classList.add('heading');
  incompletedTodosHeading.textContent = 'Невыполненные задачи';

  const incompletedTodosList = document.createElement('ul');
  incompletedTodosList.classList.add('todos-list');

  const noIncompletedTodos = document.createElement('p');
  noIncompletedTodos.classList.add('no-todos', 'hidden');
  noIncompletedTodos.textContent = 'Нет активных задач';

  incompletedContainer.append(incompletedTodosHeading, noIncompletedTodos, incompletedTodosList);

  const completedContainer = document.createElement('div');
  completedContainer.classList.add('todos-container');

  const completedTodosHeading = document.createElement('h2');
  completedTodosHeading.classList.add('heading');
  completedTodosHeading.textContent = 'Выполненные задачи';

  const completedTodosList = document.createElement('ul');
  completedTodosList.classList.add('todos-list');

  const noCompletedTodos = document.createElement('p');
  noCompletedTodos.classList.add('no-todos', 'hidden');
  noCompletedTodos.textContent = 'Нет выполненных задач';

  completedContainer.append(completedTodosHeading, noCompletedTodos, completedTodosList);

  todosContainer.append(controls, incompletedContainer, completedContainer);

  function updateTodos(todo: TodoItemType) {
    copyTodos = [...copyTodos, todo];
    updateLocalStorage(copyTodos);
    renderTodos(copyTodos);
  }

  function onChangeTodo(change: ChangeType) {
    if (change.type === 'update') {
      const todoIndex = copyTodos.findIndex((item) => item.id === change.todo.id);
      if (todoIndex === -1) return;
      copyTodos[todoIndex] = { ...change.todo };
    }
    if (change.type === 'delete') {
      copyTodos = copyTodos.filter((todo) => todo.id !== change.id);
    }
    renderTodos(copyTodos);
    updateLocalStorage(copyTodos);
  }

  [radioAll, radioIncompleted, radioCompleted].forEach((checkbox) => {
    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        const checkboxId = checkbox.id;

        switch (checkboxId) {
          case 'all':
            incompletedContainer.classList.remove('hidden');
            completedContainer.classList.remove('hidden');
            break;
          case 'incompleted':
            incompletedContainer.classList.remove('hidden');
            completedContainer.classList.add('hidden');
            break;
          case 'completed':
            incompletedContainer.classList.add('hidden');
            completedContainer.classList.remove('hidden');
            break;
        }
      }
    });
  });

  filterInput.addEventListener('input', (event: Event) => {
    const { target } = event;
    if (target instanceof HTMLInputElement) {
      if (target.value) {
        const filteredTodos = copyTodos.filter((todo) =>
          todo.todo.toLowerCase().includes(target.value.toLowerCase())
        );
        renderTodos(filteredTodos);
      } else {
        renderTodos(copyTodos);
      }
    }
  });

  function renderTodos(todos: TodoItemType[]) {
    const incompletedTodos = [...todos.filter((todo) => !todo.isDone)];
    const completedTodos = [...todos.filter((todo) => todo.isDone)];
    if (incompletedTodos.length === 0) {
      noIncompletedTodos.classList.remove('hidden');
      incompletedTodosList.classList.add('hidden');
    } else {
      noIncompletedTodos.classList.add('hidden');
      incompletedTodosList.classList.remove('hidden');
    }

    incompletedTodosList.replaceChildren(
      ...incompletedTodos.map((todo) => TodoItem(todo, onChangeTodo))
    );

    if (completedTodos.length === 0) {
      noCompletedTodos.classList.remove('hidden');
      completedTodosList.classList.add('hidden');
    } else {
      noCompletedTodos.classList.add('hidden');
      completedTodosList.classList.remove('hidden');
    }

    completedTodosList.replaceChildren(
      ...completedTodos.map((todo) => TodoItem(todo, onChangeTodo))
    );
  }

  renderTodos(copyTodos);

  return { todosContainer, updateTodos } as const;
}
