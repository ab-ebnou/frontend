import { Trans } from "@lingui/react/macro";
import { useTodoContext } from "../contexts/TodoContext";

export default function ArchivedTaskList() {
  const { actions, selectors } = useTodoContext();
  const archivedTodos = selectors.getArchivedTodos();

  return (
    <section aria-labelledby="archives-title">
      <h1 id="archives-title">
        <Trans>Tâches archivées</Trans>
      </h1>
      {archivedTodos.length === 0 ? (
        <p className="empty-state">
          <Trans>Aucune tâche archivée</Trans>
        </p>
      ) : (
        <ul>
          {archivedTodos.map((todo) => (
            <li key={todo.id}>
              <span>{todo.text}</span>
              <button
                type="button"
                onClick={() => actions.restoreTodo(todo.id)}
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
