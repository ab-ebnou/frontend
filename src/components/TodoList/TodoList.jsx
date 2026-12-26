import { Trans, Plural } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../../contexts/TodoContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

export default function TodoList() {
  const { state, actions, selectors } = useTodoContext();
  const { _ } = useLingui();
  const todos = selectors.getTodos();
  const stats = selectors.getStats();

  useDocumentTitle(_(msg`Mes tâches`));

  const getFilterClass = (name) => {
    if (state.filter === name) {
      return "filter-active";
    }
    return "";
  };

  return (
    <section aria-labelledby="todos-title">
      <h1 id="todos-title">
        <Trans>Mes tâches</Trans>
      </h1>
      <p className="todo-stats">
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
      <div
        className="todo-filters"
        role="group"
        aria-label={_(msg`Filtrer les tâches`)}
      >
        <button
          type="button"
          className={getFilterClass("all")}
          aria-pressed={state.filter === "all"}
          onClick={() => actions.setFilter("all")}
        >
          <Trans>Toutes</Trans>
        </button>
        <button
          type="button"
          className={getFilterClass("active")}
          aria-pressed={state.filter === "active"}
          onClick={() => actions.setFilter("active")}
        >
          <Trans>Actives</Trans>
        </button>
        <button
          type="button"
          className={getFilterClass("completed")}
          aria-pressed={state.filter === "completed"}
          onClick={() => actions.setFilter("completed")}
        >
          <Trans>Terminées</Trans>
        </button>
      </div>
      <TodoForm />
      {!state.loading && todos.length === 0 ? (
        <div className="empty-state">
          <Trans>Aucune tâche à afficher</Trans>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </section>
  );
}