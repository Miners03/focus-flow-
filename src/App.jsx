import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './App.css';

const QUOTES = [
  "The only way to do great work is to love what you do.",
  "Don't count the days, make the days count.",
  "Focus on being productive instead of busy.",
  "Your future is created by what you do today, not tomorrow.",
  "The secret of getting ahead is getting started."
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [category, setCategory] = useState('Personal');
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [quote, setQuote] = useState('');

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
      confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#ec4899', '#8b5cf6', '#10b981']
      });
    }
  }, [tasks]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
      category,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
    setInput('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  return (
    <main>
      {/* Sidebar / Stats Section */}
      <aside className="sidebar glass">
        <header className="brand-header">
          <h1>FocusFlow</h1>
          <p className="quote">"{quote}"</p>
        </header>

        <section className="stats-section">
          <div className="progress-card">
            <div className="progress-info">
              <h3>Today's Focus</h3>
              <p>{completedCount} of {tasks.length} tasks done</p>
            </div>
            <div className="progress-ring-container">
              <div className="progress-percentage">{progress}%</div>
            </div>
            <div className="progress-bar-minimal">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          <button className="theme-toggle-large" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? '🌙 Switch to Dark' : '☀️ Switch to Light'}
          </button>
        </section>

        <footer className="sidebar-footer">
          <p>Organize your day, beautifully.</p>
        </footer>
      </aside>

      {/* Main Content / Tasks Section */}
      <section className="content-area">
        <div className="input-container glass">
          <form onSubmit={addTask} className="task-form-premium">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="What's your next move?"
              className="premium-input"
            />
            <div className="form-actions">
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="premium-select">
                <option>Personal</option>
                <option>Work</option>
                <option>Study</option>
              </select>
              <button type="submit" className="add-btn-premium">Add to Flow</button>
            </div>
          </form>
        </div>

        <div className="task-scroll-area">
          <div className="task-grid">
            {tasks.map(task => (
              <div key={task.id} className={`task-card glass ${task.completed ? 'completed' : ''}`}>
                <div className="card-top">
                  <span className={`pill-tag ${task.category.toLowerCase()}`}>{task.category}</span>
                  <button onClick={() => deleteTask(task.id)} className="icon-delete" title="Remove">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>

                <p className="card-text">{task.text}</p>

                <div className="card-bottom">
                  <span className="task-date">{new Date(task.createdAt).toLocaleDateString()}</span>
                  <div className="checkbox-custom">
                    <input
                      type="checkbox"
                      id={`check-${task.id}`}
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    <label htmlFor={`check-${task.id}`}>{task.completed ? 'Done' : 'Mark Done'}</label>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {tasks.length === 0 && (
            <div className="empty-dashboard">
              <div className="empty-svg">✨</div>
              <h2>Your flow is clear</h2>
              <p>Ready for a productive session?</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
