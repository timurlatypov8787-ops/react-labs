import { useTodos } from '../context/TodoContext';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { filteredTodos } = useTodos();

  if (filteredTodos.length === 0) {
    return <p className="empty-state">Задач пока нет</p>;
  }

  return (
    <ul className="todo-list">
      {filteredTodos.map((t) => (
        <TodoItem key={t.id} todo={t} />
      ))}
    </ul>
  );
}