import { useTodos } from '../context/TodoContext';

export default function TodoFilters() {
  const { filter, setFilter } = useTodos();

  return (
    <div className="filters">
      <button 
        className={filter === 'all' ? 'active' : ''} 
        onClick={() => setFilter('all')}
      >
        Все
      </button>
      <button 
        className={filter === 'active' ? 'active' : ''} 
        onClick={() => setFilter('active')}
      >
        Активные
      </button>
      <button 
        className={filter === 'completed' ? 'active' : ''} 
        onClick={() => setFilter('completed')}
      >
        Выполненные
      </button>
    </div>
  );
}