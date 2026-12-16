import { useEffect, useRef, useState } from 'react';
import './App.css';

function TaskCard({ number, title, description, children }) {
  return (
    <section className="task-card">
      <div className="task-heading">
        <span className="task-number">0{number}</span>
        <div><h2>{title}</h2><p>{description}</p></div>
      </div>
      <div className="task-content">{children}</div>
    </section>
  );
}

export default function App() {
  // Task 1: useState Counter
  const [count, setCount] = useState(0);
  // Task 2: Show/Hide Text
  const [visible, setVisible] = useState(false);
  // Task 3: Input Value
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  // Task 4: useRef
  const inputRef = useRef(null);
  // Task 5: Object and spread operator
  const [user, setUser] = useState({ name: 'Monib', age: 25 });

  // Task 6: useEffect
  useEffect(() => {
    console.log('Component Loaded');
  }, []);

  function changeName() {
    setUser((oldUser) => ({
      ...oldUser,
      name: oldUser.name === 'Monib' ? 'React Developer' : 'Monib',
    }));
  }

  function displayInput(event) {
    event.preventDefault();
    setOutput(input.trim());
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-badge"><span className="status-dot" /> REACT.JS PRACTICE</div>
        <h1>React Hooks <span>Playground</span></h1>
        <p className="hero-description">Six hands-on tasks to practice the fundamentals of React. Learn by interacting with each component.</p>
        <div className="hero-meta"><span>⚛ React</span><span>✦ Vite</span><span>⌘ JavaScript</span></div>
      </header>

      <div className="section-label"><span>YOUR TASKS</span><span>06 COMPONENTS</span></div>
      <div className="tasks-grid">
        <TaskCard number="1" title="useState Counter" description="Increase or decrease the counter value.">
          <div className="counter-display" aria-live="polite">{count}</div>
          <div className="button-row">
            <button className="btn btn-primary" onClick={() => setCount((n) => n + 1)}>+ Increase</button>
            <button className="btn btn-secondary" onClick={() => setCount((n) => n - 1)}>− Decrease</button>
          </div>
          <p className="helper-text">The counter starts at 0.</p>
        </TaskCard>

        <TaskCard number="2" title="Show / Hide Text" description="Toggle a message with conditional rendering.">
          <div className={visible ? 'message-box message-visible' : 'message-box'} aria-live="polite">
            {visible ? <><span>✦</span><strong>Hello React</strong></> : <span className="muted-message">Your message is currently hidden.</span>}
          </div>
          <button className="btn btn-primary full-button" onClick={() => setVisible((v) => !v)}>{visible ? 'Hide Text' : 'Show Text'}</button>
        </TaskCard>

        <TaskCard number="3" title="Input Value" description="Type something and display it on the screen.">
          <form onSubmit={displayInput}>
            <label className="field-label" htmlFor="display-input">YOUR MESSAGE</label>
            <input id="display-input" className="text-input" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type something here..." />
            <button className="btn btn-primary full-button" type="submit" disabled={!input.trim()}>Display Value →</button>
          </form>
          <div className="result-box" aria-live="polite"><span className="result-label">OUTPUT</span><p>{output || 'Your submitted text will appear here.'}</p></div>
        </TaskCard>

        <TaskCard number="4" title="useRef Focus" description="Focus the input field programmatically.">
          <label className="field-label" htmlFor="focus-input">INPUT FIELD</label>
          <input id="focus-input" ref={inputRef} className="text-input" placeholder="Click the button below..." />
          <button className="btn btn-primary full-button" onClick={() => inputRef.current?.focus()}>◎ Focus Input</button>
          <p className="helper-text">Click the button to automatically focus the field.</p>
        </TaskCard>

        <TaskCard number="5" title="Working with Object" description="Update an object using the spread operator.">
          <div className="profile-box">
            <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="profile-details"><span className="result-label">USER PROFILE</span><strong>{user.name}</strong><span>{user.age} years old</span></div>
            <span className="profile-check">✓</span>
          </div>
          <button className="btn btn-primary full-button" onClick={changeName}>Change User Name</button>
          <p className="helper-text">The age stays the same because we use ...oldUser.</p>
        </TaskCard>

        <TaskCard number="6" title="useEffect" description="Run an effect once when the component loads.">
          <div className="welcome-box"><span className="welcome-icon">⚛</span><strong>Welcome to React</strong><span className="loaded-indicator"><i /> Component mounted</span></div>
          <div className="console-note"><span className="console-symbol">›_</span><div><span className="result-label">BROWSER CONSOLE</span><code>Component Loaded</code></div></div>
          <p className="helper-text">Open DevTools → Console to see the message.</p>
        </TaskCard>
      </div>
      <footer className="footer"><span>⚛</span><p>Built with React, Vite & a little curiosity.</p><small>KEEP LEARNING · KEEP BUILDING</small></footer>
    </main>
  );
}