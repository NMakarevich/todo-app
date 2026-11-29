import type { TodoItemType } from '../TodoItem/types.ts';

export type UpdateLocalStorage = (todos: TodoItemType[]) => void;
export type ReturnTodoList = {
  todosContainer: HTMLElement;
  updateTodos: (todo: TodoItemType) => void;
};
