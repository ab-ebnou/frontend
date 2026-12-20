import { Trans, Plural } from "@lingui/react/macro";
import { useTodoContext } from "../../contexts/TodoContext";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { selectors } = useTodoContext();
  const todos = selectors.getTodos();
  const stats = selectors.getStats();

  return (
    <div>
      <h1>
        <Trans>Mes tâches</Trans>
      </h1>
            <p>
        <Trans>
          {stats.completed} / {stats.total} tâches terminées
        </Trans>
        {stats.active > 0 && (
          <span>
            {" • "}
            <Plural value={stats.active} one="# restante" other="# restantes" />
          </span>
        )}
      </p>
      <TodoForm />
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}