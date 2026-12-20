import { Trans } from "@lingui/react/macro";
import { useTodoContext } from "../../contexts/TodoContext";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { selectors } = useTodoContext();
  const todos = selectors.getTodos();

  return (
    <div>
      <h1>
        <Trans>Mes tâches</Trans>
      </h1>
      <TodoForm />
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}