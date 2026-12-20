import { useState } from "react";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../../contexts/TodoContext";

export default function TodoForm() {
  const [inputText, setInputText] = useState("");
  const { state, actions } = useTodoContext();
  const { _ } = useLingui();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim() !== "") {
      actions.addTodo(inputText.trim());
      setInputText("");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="new-todo">
          <Trans>Nouvelle tâche</Trans>
        </label>
        <input
          id="new-todo"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={_(msg`Ajouter une nouvelle tâche...`)}
        />
        <button type="submit" disabled={inputText.trim() === ""}>
          <Trans>Ajouter</Trans>
        </button>
      </form>
      <div className="form-status">
        {state.loading && (
          <span>
            <Trans>Chargement en cours...</Trans>
          </span>
        )}
        {state.error && <span>{state.error}</span>}
      </div>
    </div>
  );
}