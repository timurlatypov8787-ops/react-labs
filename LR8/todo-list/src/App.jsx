import { useTodos } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoFilters from './components/TodoFilters';
import TodoList from './components/TodoList';

export default function App() {
  const { activeCount, clearCompleted } = useTodos();

  return (
    <div className="app-container">
      <h1>Мои задачи</h1>
      <TodoForm />
      <TodoFilters />
      <TodoList />
      
      <div className="footer">
        <span>Осталось: {activeCount}</span>
        <button className="clear-btn" onClick={clearCompleted}>
          Очистить выполненные
        </button>
      </div>
    </div>
  );
}