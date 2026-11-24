import { getFromLocalStorage, saveToLocalStorage } from '../../utils/localStorage.ts';
import type { TodoItemType } from '../../components/TodoItem/types.ts';
import TodoForm from '../../components/TodoForm/TodoForm.ts';

import './TodoPage.css';
import TodoList from '../../components/TodoList/TodoList.ts';

export default function TodoPage() {
  const dateQuery = window.location.search.substring(1);
  if (!dateQuery) {
    window.location.replace('/calendar');
  }

  const queries = dateQuery.split('&').reduce(
    (obj, query) => {
      const [key, value] = query.split('=');
      obj[key] = value;
      return obj;
    },
    {} as Record<string, string>
  );

  const date = queries['date'];
  if (!date || new Date(date).toString() === 'Invalid Date') {
    window.location.replace('/calendar');
  }

  const storage = getFromLocalStorage<Record<string, TodoItemType[]>>('todos', {});
  const todos = storage[date] ?? [];

  const todoPage = document.createElement('div');
  todoPage.className = 'todo-page';

  const pageHeading = document.createElement('h1');
  pageHeading.classList.add('page-title');
  pageHeading.textContent = `Список задач на ${new Date(date).toLocaleDateString('ru-RU')}`;

  function addNewTodo(newTodo: TodoItemType) {
    todos.push(newTodo);
    updateLocalStorage(todos);
    updateTodos(todos);
  }

  function updateLocalStorage(todos: TodoItemType[]) {
    storage[date] = [...todos];
    saveToLocalStorage('todos', storage);
  }

  const { todosContainer, updateTodos } = TodoList(todos, updateLocalStorage);

  todoPage.append(pageHeading, TodoForm(addNewTodo), todosContainer);

  return todoPage;
}
