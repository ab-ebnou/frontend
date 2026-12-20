import { Trans, Plural } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../../contexts/TodoContext";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { state, actions, selectors } = useTodoContext();
  const { _ } = useLingui();
  const todos = selectors.getTodos();
  const stats = selectors.getStats();

  const getFilterClass = (name) => {
    if (state.filter === name) {
      return "filter-active";
    }
    return "";
  };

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
      <div role="group" aria-label={_(msg`Filtrer les tâches`)}>
        <button
          type="button"
          className={getFilterClass("all")}
          onClick={() => actions.setFilter("all")}
        >
          <Trans>Toutes</Trans>
        </button>
        <button
          type="button"
          className={getFilterClass("active")}
          onClick={() => actions.setFilter("active")}
        >
          <Trans>Actives</Trans>
        </button>
        <button
          type="button"
          className={getFilterClass("completed")}
          onClick={() => actions.setFilter("completed")}
        >
          <Trans>Terminées</Trans>
        </button>
      </div>
      <TodoForm />
      {!state.loading && todos.length === 0 && (
        <div className="empty-state">
          <Trans>Aucune tâche à afficher</Trans>
        </div>
      )}
      <ul>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
    </div>
  );
}