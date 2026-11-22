import { getFromLocalStorage, saveToLocalStorage } from '../../utils/localStorage.ts';
import type { TodoItemType } from '../../components/TodoItem/types.ts';
import TodoForm from '../../components/TodoForm/TodoForm.ts';

import './TodoPage.css';
import TodoList from '../../components/TodoList/TodoList.ts';

export default function TodoPage() {
  const dateQuery = window.location.search;
  if (!dateQuery) {
    window.location.href = '/calendar';
  }

  const dateString = dateQuery.substring(1).split('&')[0];
  if (new Date(dateString).toString() === 'Invalid Date') {
    window.location.href = '/calendar';
  }

  const storage = getFromLocalStorage<Record<string, TodoItemType[]>>('todos', {});
  const todos = storage[dateString] ?? [];

  const todoPage = document.createElement('div');
  todoPage.className = 'todo-page';

  const pageHeading = document.createElement('h1');
  pageHeading.classList.add('page-title');
  pageHeading.textContent = `Список задач на ${new Date(dateString).toLocaleDateString('ru-RU')}`;

  function addNewTodo(newTodo: TodoItemType) {
    todos.push(newTodo);
    updateLocalStorage(todos);
    updateTodos(todos);
  }

  function updateLocalStorage(todos: TodoItemType[]) {
    storage[dateString] = [...todos];
    saveToLocalStorage('todos', storage);
  }

  const { todosContainer, updateTodos } = TodoList(todos, updateLocalStorage);

  todoPage.append(pageHeading, TodoForm(addNewTodo), todosContainer);

  return todoPage;
}
