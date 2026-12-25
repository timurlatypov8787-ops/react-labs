import { useRef, useState } from 'react';
import { MAX_TODO_LENGTH, validateTodoTitle } from '../utils/todoValidation';

function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const inputRef = useRef(null);

  const error = validateTodoTitle(text);
  const isTooLong = text.length > MAX_TODO_LENGTH;
  const isNearLimit = text.length >= MAX_TODO_LENGTH - 15 && !isTooLong;
  const showError = Boolean(error) && (isTooLong || touched || hasSubmitted);
  const describedBy = showError
    ? 'todo-form-error todo-form-counter'
    : 'todo-form-counter';

  const handleSubmit = (e) => {
    e.preventDefault();

    if (error) {
      setHasSubmitted(true);
      inputRef.current?.focus();
      return;
    }

    onAdd(text.trim());
    setText('');
    setTouched(false);
    setHasSubmitted(false);
  };

  return (
    <form className="todo-form-wrapper" onSubmit={handleSubmit} noValidate>
      <div className="todo-form-row">
        <input
          ref={inputRef}
          className={`todo-input${showError ? ' is-invalid' : ''}`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-label="Текст новой задачи"
          aria-invalid={showError}
          aria-describedby={describedBy}
          placeholder="Новая задача"
        />
        <button type="submit" disabled={isTooLong}>
          Добавить
        </button>
      </div>

      <div className="todo-form-meta">
        {showError ? (
          <p id="todo-form-error" className="form-error" role="alert">
            {error}
          </p>
        ) : (
          <span />
        )}

        <span
          id="todo-form-counter"
          className={`char-counter${isTooLong ? ' is-over' : isNearLimit ? ' is-near' : ''}`}
        >
          {text.length} / {MAX_TODO_LENGTH}
        </span>
      </div>
    </form>
  );
}

export default TodoForm;