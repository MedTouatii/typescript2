import React, { useState } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount((value) => value + 1);
  const decrement = () => setCount((value) => Math.max(0, value - 1));
  const reset = () => setCount(0);

  return (
    <div className="counter">
      <div className="counter__value" aria-live="polite">
        {count}
      </div>
      <div className="counter__actions">
        <button type="button" onClick={decrement} aria-label="Decrease counter">
          -1
        </button>
        <button type="button" onClick={reset} aria-label="Reset counter">
          Reset
        </button>
        <button type="button" onClick={increment} aria-label="Increase counter">
          +1
        </button>
      </div>
    </div>
  );
};

export default Counter;