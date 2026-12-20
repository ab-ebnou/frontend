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

  useEffect(() => {
    if (todo.isEditing) {
      inputRef.current.focus();
    }
  }, [todo.isEditing]);

  const handleStartEdit = () => {
    setEditText(todo.text);
    actions.startEdit(todo.id);
  };

  const handleSave = () => {
    if (editText.trim() !== "") {
      actions.saveTodo(todo.id, editText.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    }
    if (e.key === "Escape") {
      setEditText(todo.text);
      actions.cancelEdit(todo.id);
    }
  };

  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => actions.toggleTodo(todo.id)}
        aria-label={todo.text}
      />
      {todo.isEditing && (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyPress}
          onBlur={handleSave}
          aria-label={_(msg`Modifier la tâche`)}
        />
      )}
      {!todo.isEditing && (
        <span onDoubleClick={handleStartEdit}>{todo.text}</span>
      )}
      {!todo.isEditing && (
        <button type="button" onClick={handleStartEdit}>
          <Trans>Éditer</Trans>
        </button>
      )}
      <button type="button" onClick={() => actions.deleteTodo(todo.id)}>
        <Trans>Supprimer</Trans>
      </button>
      <button type="button" onClick={() => actions.archiveTodo(todo.id)}>
        <Trans>Archiver</Trans>
      </button>
    </li>
  );
}   