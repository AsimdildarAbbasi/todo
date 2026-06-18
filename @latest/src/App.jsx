import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  // Load tasks from localStorage, or initialize with two premium demo tasks
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('sleek_todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved todos', e);
      }
    }
    return [
      { id: '1', text: 'Design a premium glassmorphic interface' },
      { id: '2', text: 'Build simple todo logic in React' }
    ];
  });

  const [taskText, setTaskText] = useState('');

  // Persist tasks in local storage
  useEffect(() => {
    localStorage.setItem('sleek_todos', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now().toString(),
      text: trimmed
    };

    setTasks(prev => [...prev, newTask]);
    setTaskText('');
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleEditTask = (id, newText) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  return (
    <div className="todo-container" id="todo-app-root">
      {/* Left Pane: Input and Brand */}
      <section className="todo-left-pane">
        <div className="todo-brand">
          <div className="todo-logo-icon">
            <svg 
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              style={{ color: '#ffffff' }}
            >
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h1> Todo</h1>
          <p>A simple, clutter-free space to capture your tasks and keep your focus sharp.</p>
        </div>

        <form onSubmit={handleAddTask} className="input-group" id="todo-form">
          <input 
            id="todo-input-field"
            type="text" 
            value={taskText} 
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Write something & press enter..." 
            className="todo-input"
            autoComplete="off"
          />
          <button type="submit" className="add-btn" aria-label="Add Task" id="add-task-button">
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </form>
      </section>

      {/* Right Pane: Live Task Fields list */}
      <section className="todo-right-pane">
        <div className="todo-list-header">
          <h2>Active Tasks</h2>
          <span className="todo-badge" id="task-counter-badge">{tasks.length}</span>
        </div>

        <div className="todo-list" id="todo-items-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <svg 
                className="empty-icon"
                width="48" 
                height="48" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path d="m9 12 2 2 4-4"></path>
              </svg>
              <p>Your workspace is clear</p>
            </div>
          ) : (
            tasks.map(task => (
              <div key={task.id} className="todo-item" id={`todo-item-${task.id}`}>
                <input 
                  type="text" 
                  value={task.text} 
                  onChange={(e) => handleEditTask(task.id, e.target.value)}
                  className="todo-item-field" 
                  aria-label="Task text"
                />
                <button 
                  onClick={() => handleDeleteTask(task.id)} 
                  className="delete-btn" 
                  aria-label="Delete task"
                  id={`delete-btn-${task.id}`}
                >
                  <svg 
                    width="18" 
                    height="18" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default App;