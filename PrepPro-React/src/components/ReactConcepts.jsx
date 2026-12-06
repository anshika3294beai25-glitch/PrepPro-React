import React, { useEffect, useRef, useState } from 'react';
import { usePrepPro } from '../context/AppContext.jsx';

// These examples are intentionally interactive so each React concept can be
// demonstrated live while explaining the PrepPro project.
const companyImages = [
  { name: 'Google', src: '/images/google.png' },
  { name: 'Microsoft', src: '/images/microsoft.png' },
  { name: 'Amazon', src: '/images/amazon.png' },
  { name: 'Apple', src: '/images/apple.png' },
  { name: 'Netflix', src: '/images/netflix.png' },
  { name: 'Adobe', src: '/images/adobe.png' },
];

export default function ReactConcepts() {
  // useState: stores values that can change and cause the component to re-render.
  const [count, setCount] = useState(0);
  const [studentName, setStudentName] = useState('');
  const [effectMessage, setEffectMessage] = useState('Change the counter to run the effect.');
  const [promiseStatus, setPromiseStatus] = useState('Click the button to start the Promise example.');
  const [isLoading, setIsLoading] = useState(false);

  // useRef: keeps a reference to a DOM element without causing a re-render.
  const nameInputRef = useRef(null);

  // useContext: reads shared theme data from AppProvider without prop drilling.
  const { theme, setTheme } = usePrepPro();

  // useEffect: runs after render when count changes. Cleanup is returned when needed.
  useEffect(() => {
    setEffectMessage(`useEffect ran because the counter changed to ${count}.`);
    return () => {
      // Cleanup runs before this effect runs again and when the component unmounts.
    };
  }, [count]);

  const focusNameInput = () => {
    nameInputRef.current?.focus();
  };

  // Promise: represents a value that may become available in the future.
  // Promise.all waits until all supplied promises have fulfilled.
  const runPromiseExample = () => {
    setIsLoading(true);
    setPromiseStatus('Loading company information...');

    const loadCompany = (name) =>
      new Promise((resolve) => {
        window.setTimeout(() => resolve(`${name} data loaded`), 700);
      });

    Promise.all([loadCompany('Google'), loadCompany('Microsoft'), loadCompany('Amazon')])
      .then((results) => {
        setPromiseStatus(results.join(' • '));
      })
      .catch((error) => {
        setPromiseStatus(`Something went wrong: ${error.message}`);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section className="react-concepts" id="react-concepts">
      <div className="section-header">
        <span>LIVE REACT DEMONSTRATION</span>
        <h2>React Concepts Used in This Project</h2>
        <p>Small working examples of the hooks and JavaScript concepts covered in class.</p>
      </div>

      <div className="react-concepts-grid">
        <article className="react-concept-card">
          <span className="react-concept-number">01</span>
          <h3>useState()</h3>
          <p>Stores component data. Updating state automatically re-renders the UI.</p>
          <div className="concept-demo">
            <strong className="concept-counter">{count}</strong>
            <div className="concept-actions">
              <button type="button" onClick={() => setCount((current) => current - 1)}>− Decrease</button>
              <button type="button" onClick={() => setCount((current) => current + 1)}>+ Increase</button>
              <button type="button" onClick={() => setCount(0)}>Reset</button>
            </div>
          </div>
          <code>const [count, setCount] = useState(0);</code>
        </article>

        <article className="react-concept-card">
          <span className="react-concept-number">02</span>
          <h3>useEffect()</h3>
          <p>Runs side effects after rendering. This example reacts whenever the counter changes.</p>
          <div className="concept-demo">
            <p className="concept-result" aria-live="polite">{effectMessage}</p>
          </div>
          <code>useEffect(() =&gt; {'{'} ... {'}'}, [count]);</code>
        </article>

        <article className="react-concept-card">
          <span className="react-concept-number">03</span>
          <h3>useRef()</h3>
          <p>References a DOM element directly. Click the button to focus the input without state.</p>
          <div className="concept-demo">
            <input
              ref={nameInputRef}
              value={studentName}
              onChange={(event) => setStudentName(event.target.value)}
              placeholder="Enter student name"
              aria-label="Student name"
            />
            <button type="button" onClick={focusNameInput}>Focus input</button>
            <p className="concept-result">Hello, {studentName || 'student'}!</p>
          </div>
          <code>const nameInputRef = useRef(null);</code>
        </article>

        <article className="react-concept-card">
          <span className="react-concept-number">04</span>
          <h3>useContext()</h3>
          <p>Shares data across components. PrepPro's AppProvider stores the app-wide theme.</p>
          <div className="concept-demo">
            <p className="concept-result">Current application theme: <strong>{theme}</strong></p>
            <button type="button" onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}>
              Switch to {theme === 'dark' ? 'Light' : 'Dark'} Theme
            </button>
          </div>
          <code>const {'{ theme, setTheme }'} = usePrepPro();</code>
        </article>

        <article className="react-concept-card react-concept-wide">
          <span className="react-concept-number">05</span>
          <h3>Displaying Images Through an Array</h3>
          <p>Company image details are stored in an array. The map() method creates one image card for every item.</p>
          <div className="react-image-grid">
            {companyImages.map((company) => (
              <figure key={company.name}>
                <img src={company.src} alt={`${company.name} logo`} />
                <figcaption>{company.name}</figcaption>
              </figure>
            ))}
          </div>
          <code>companyImages.map((company) =&gt; (&lt;img src=&#123;company.src&#125; /&gt;))</code>
        </article>

        <article className="react-concept-card react-concept-wide">
          <span className="react-concept-number">06</span>
          <h3>Promise</h3>
          <p>A Promise handles an asynchronous operation. Promise.all() waits for all three simulated company requests.</p>
          <div className="concept-demo">
            <button type="button" onClick={runPromiseExample} disabled={isLoading}>
              {isLoading ? 'Loading...' : 'Run Promise Example'}
            </button>
            <p className="concept-result" aria-live="polite">{promiseStatus}</p>
          </div>
          <code>Promise.all([...]).then(...).catch(...).finally(...);</code>
        </article>
      </div>
    </section>
  );
}
