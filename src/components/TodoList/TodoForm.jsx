import { useState } from "react";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../../contexts/TodoContext";

export default function TodoForm() {
  const [inputText, setInputText] = useState("");
  const { state, actions } = useTodoContext();
  const { _ } = useLingui();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedText = inputText.trim();
    if (trimmedText === "") {
      return;
    }
    actions.addTodo(trimmedText);
    setInputText("");
  };

  return (
    <div>
      <form className="todo-form" onSubmit={handleSubmit}>
        <label htmlFor="new-todo">
          <Trans>Nouvelle tâche</Trans>
        </label>
        <input
          id="new-todo"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={_(msg`Ajouter une nouvelle tâche...`)}
          aria-invalid={Boolean(state.error)}
          aria-describedby={state.error ? "todo-form-error" : undefined}
        />
        <button
          type="submit"
          disabled={inputText.trim() === "" || state.loading}
        >
          <Trans>Ajouter</Trans>
        </button>
      </form>
      <div className="form-status">
        {state.loading && (
          <span role="status" aria-live="polite">
            <Trans>Chargement en cours...</Trans>
          </span>
        )}
        {state.error && (
          <span id="todo-form-error" className="form-error" role="alert">
            <Trans>Erreur : {state.error}</Trans>
          </span>
        )}
      </div>
    </div>
  );
}