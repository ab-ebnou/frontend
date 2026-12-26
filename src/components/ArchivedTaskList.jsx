import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../contexts/TodoContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export default function ArchivedTaskList() {
  const { actions, selectors } = useTodoContext();
  const { _ } = useLingui();
  const archivedTodos = selectors.getArchivedTodos();

  useDocumentTitle(_(msg`Tâches archivées`));

  return (
    <section aria-labelledby="archives-title">
      <h1 id="archives-title">
        <Trans>Tâches archivées</Trans>
      </h1>
      {archivedTodos.length === 0 ? (
        <div className="empty-state">
          <Trans>Aucune tâche archivée</Trans>
        </div>
      ) : (
        <ul className="todo-list">
          {archivedTodos.map((todo) => (
            <li key={todo.id} className="todo-item">
              <span className="todo-text">{todo.text}</span>
              <button
                type="button"
                onClick={() => actions.restoreTodo(todo.id)}
                aria-label={_(msg`Restaurer ${todo.text}`)}
              >
                <Trans>Restaurer</Trans>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}