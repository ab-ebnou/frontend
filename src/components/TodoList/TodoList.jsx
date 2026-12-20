import { Trans } from "@lingui/react/macro";
import { useTodoContext } from "../../contexts/TodoContext";

export default function TodoList() {
  const { selectors } = useTodoContext();
  const todos = selectors.getTodos();

  return (
    <div>
      <h1>
        <Trans>Mes tâches</Trans>
      </h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  );
}