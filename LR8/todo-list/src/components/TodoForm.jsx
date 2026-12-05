import { useState } from 'react';
import { useTodos } from '../context/TodoContext';

export default function TodoForm() {
  const { addTodo } = useTodos();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text.trim());
    setText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input 
        type="text" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Что нужно сделать?"
      />
      <button type="submit">Добавить</button>
    </form>
  );
}