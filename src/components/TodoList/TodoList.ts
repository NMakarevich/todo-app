export default function TodoList(todos: unknown[]) {
  const copyTodos = [...todos];
  console.log(copyTodos);

  const todosContainer = document.createElement('div');
  todosContainer.classList.add('todos');

  const controls = document.createElement('div');
  controls.classList.add('todo-list_controls');

  const radioFilters = document.createElement('div');
  const radioAll = document.createElement('input');
  radioAll.type = 'radio';
  radioAll.classList.add('radio');
  radioAll.id = 'radio-all';
  radioAll.name = 'todo-radio';

  const radioAllLabel = document.createElement('label');
  radioAllLabel.classList.add('radio-label');
  radioAllLabel.htmlFor = 'radio-all';
  radioAllLabel.textContent = 'Все';
  radioAllLabel.append(radioAll);

  const radioIncompleted = document.createElement('input');
  radioIncompleted.type = 'radio';
  radioIncompleted.classList.add('radio');
  radioIncompleted.id = 'radio-incomplete';
  radioIncompleted.name = 'todo-radio';

  const radioIncompletedLabel = document.createElement('label');
  radioIncompletedLabel.classList.add('radio-label');
  radioIncompletedLabel.htmlFor = 'radio-incompleted';
  radioIncompletedLabel.textContent = 'Не выполненные';
  radioIncompletedLabel.append(radioIncompleted);

  const radioCompleted = document.createElement('input');
  radioCompleted.type = 'radio';
  radioCompleted.classList.add('radio');
  radioCompleted.id = 'radio-completed';
  radioCompleted.name = 'todo-radio';

  const radioCompletedLabel = document.createElement('label');
  radioCompletedLabel.classList.add('radio-label');
  radioCompletedLabel.htmlFor = 'radio-completed';
  radioCompletedLabel.textContent = 'Выполненные';
  radioCompletedLabel.append(radioCompleted);

  radioFilters.append(radioAllLabel, radioIncompletedLabel, radioCompletedLabel);

  const filterInput = document.createElement('input');
  filterInput.type = 'text';
  filterInput.classList.add('input', 'filter-input');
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
  //
  // function renderTodos() {
  //   const incompletedTodos = [...copyTodos.filter((todo) => !todo.isDone)];
  //   const completedTodos = [...copyTodos.filter((todo) => todo.isDone)];
  //   if (incompletedTodos.length === 0) {
  //     noIncompletedTodos.classList.remove('hidden');
  //   } else {
  //     noIncompletedTodos.classList.add('hidden');
  //     incompletedTodosList.append(...incompletedTodos.map((todo) => TodoItem(todo)));
  //   }
  //
  //   if (completedTodos.length === 0) {
  //     noCompletedTodos.classList.remove('hidden');
  //   } else {
  //     noCompletedTodos.classList.add('hidden');
  //     completedTodosList.append(...completedTodos.map((todo) => TodoItem(todo)));
  //   }
  // }

  return todosContainer;
}
