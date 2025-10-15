import { useState, useEffect } from 'react';
import type { Todo, FilterType } from './types/types';
import TodoForm from './components/todoForm/TodoForm';
import TodoList from './components/todoList/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      if (savedTodos) {
        return JSON.parse(savedTodos);
      }
    } catch (error) {
      console.error('Ошибка при загрузке из localStorage:', error);
    }
    return [];
  });
  
  const [filter, setFilter] = useState<FilterType>('all');

  
  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos));
    } catch (error) {
      console.error('Ошибка при сохранении в localStorage:', error);
    }
  }, [todos]);

  
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos(prevTodos => [...prevTodos, newTodo]);
  };

  
  const deleteTodo = (id: string) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  };

  
  const toggleTodo = (id: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  
  const editTodo = (id: string, newText: string) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };


  const filteredTodos = todos.filter(todo => {
    switch (filter) {
      case 'active':
        return !todo.completed;
      case 'completed':
        return todo.completed;
      default:
        return true;
    }
  });

  
  const activeTodosCount = todos.filter(todo => !todo.completed).length;

  return (
    <div className="app">
      <div className="container">
        <h1>Список задач</h1>
        
        <TodoForm onAdd={addTodo} />
        
        <div className="filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : 'inactive'}`}
            onClick={() => setFilter('all')}
          >
            Все
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : 'inactive'}`}
            onClick={() => setFilter('active')}
          >
            Активные
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : 'inactive'}`}
            onClick={() => setFilter('completed')}
          >
            Выполненные
          </button>
        </div>

        <div className="todo-stats">
          Осталось задач: {activeTodosCount}
        </div>

        <TodoList 
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />
      </div>
    </div>
  );
}

export default App;