export type TodoItemType = {
  id: string;
  todo: string;
  isDone: boolean;
};

type DeleteTodo = { type: 'delete'; id: string };
type UpdateTodo = { type: 'update'; todo: TodoItemType };
export type ChangeType = DeleteTodo | UpdateTodo;

export type OnChangeTodo = (changeType: ChangeType) => void;
