import { useState, useRef, useEffect } from "react";
import { Trans } from "@lingui/react/macro";
import { msg } from "@lingui/core/macro";
import { useLingui } from "@lingui/react";
import { useTodoContext } from "../../contexts/TodoContext";

export default function TodoItem({ todo }) {
  const { actions } = useTodoContext();
  const { _ } = useLingui();
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef(null);
  const isCancellingRef = useRef(false);

  useEffect(() => {
    if (todo.isEditing) {
      isCancellingRef.current = false;
      inputRef.current?.focus();
    }
  }, [todo.isEditing]);

  const handleStartEdit = () => {
    setEditText(todo.text);
    actions.startEdit(todo.id);
  };

  const handleCancel = () => {
    isCancellingRef.current = true;
    setEditText(todo.text);
    actions.cancelEdit(todo.id);
  };

  const handleSave = () => {
    if (isCancellingRef.current) {
      isCancellingRef.current = false;
      return;
    }

    const trimmedText = editText.trim();
    if (trimmedText === "" || trimmedText === todo.text) {
      setEditText(todo.text);
      actions.cancelEdit(todo.id);
      return;
    }

    actions.saveTodo(todo.id, trimmedText);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleSave();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      handleCancel();
    }
  };

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => actions.toggleTodo(todo.id)}
        aria-label={_(msg`Marquer la tâche comme terminée : ${todo.text}`)}
      />
      {todo.isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          aria-label={_(msg`Modifier la tâche`)}
        />
      ) : (
        <span
          className={todo.completed ? "todo-text todo-text--completed" : "todo-text"}
          onDoubleClick={handleStartEdit}
        >
          {todo.text}
        </span>
      )}
      <div className="todo-item__actions">
        {!todo.isEditing && (
          <button
            type="button"
            onClick={handleStartEdit}
            aria-label={_(msg`Éditer ${todo.text}`)}
          >
            <Trans>Éditer</Trans>
          </button>
        )}
        <button
          type="button"
          onClick={() => actions.archiveTodo(todo.id)}
          aria-label={_(msg`Archiver ${todo.text}`)}
        >
          <Trans>Archiver</Trans>
        </button>
        <button
          type="button"
          onClick={() => actions.deleteTodo(todo.id)}
          aria-label={_(msg`Supprimer ${todo.text}`)}
        >
          <Trans>Supprimer</Trans>
        </button>
      </div>
    </li>
  );
}