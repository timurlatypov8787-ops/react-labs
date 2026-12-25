import { useRef, useState } from 'react';
import { MAX_TODO_LENGTH, validateTodoTitle } from '../utils/todoValidation';

function highlightMatch(text, query = '') {
  const q = query.trim().toLowerCase();
  if (!q) return text;

  const lower = text.toLowerCase();
  const index = lower.indexOf(q);
  if (index === -1) return text;

  return [
    text.slice(0, index),
    <mark key="match">{text.slice(index, index + q.length)}</mark>,
    text.slice(index + q.length),
  ];
}

function TodoItem({ todo, searchQuery, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const [touched, setTouched] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRef = useRef(null);

  const error = validateTodoTitle(draft);
  const isTooLong = draft.length > MAX_TODO_LENGTH;
  const showError = Boolean(error) && (isTooLong || touched || hasSubmitted);
  const errorId = `todo-edit-error-${todo.id}`;
  const counterId = `todo-edit-counter-${todo.id}`;
  const describedBy = showError ? `${errorId} ${counterId}` : counterId;

  const startEdit = () => {
    setDraft(todo.text);
    setTouched(false);
    setHasSubmitted(false);
    setIsEditing(true);
  };

  const cancelEdit = () => {
    setIsEditing(false);
    setTouched(false);
    setHasSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (error) {
      setHasSubmitted(true);
      inputRef.current?.focus();
      return;
    }

    onEdit(todo.id, draft.trim());
    setIsEditing(false);
    setTouched(false);
    setHasSubmitted(false);
  };

  if (isEditing) {
    return (
      <li className="todo-item">
        <form className="todo-edit-form" onSubmit={handleSubmit} noValidate>
          <input
            ref={inputRef}
            className={`todo-edit-input${showError ? ' is-invalid' : ''}`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => setTouched(true)}
            aria-label="Редактировать задачу"
            aria-invalid={showError}
            aria-describedby={describedBy}
          />

          <div className="todo-form-meta">
            {showError ? (
              <p id={errorId} className="form-error" role="alert">
                {error}
              </p>
            ) : (
              <span />
            )}

            <span
              id={counterId}
              className={`char-counter${isTooLong ? ' is-over' : ''}`}
            >
              {draft.length} / {MAX_TODO_LENGTH}
            </span>
          </div>

          <div className="todo-actions">
            <button type="submit" disabled={isTooLong}>
              Сохранить
            </button>
            <button type="button" onClick={cancelEdit}>
              Отмена
            </button>
          </div>
        </form>
      </li>
    );
  }

  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <div className="todo-item-main">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Отметить задачу "${todo.text}"`}
        />
        <span className="todo-text">
          {highlightMatch(todo.text, searchQuery)}
        </span>
      </div>

      <div className="todo-actions">
        <button type="button" onClick={startEdit}>
          Редактировать
        </button>
        <button type="button" onClick={() => onDelete(todo.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}

export default TodoItem;