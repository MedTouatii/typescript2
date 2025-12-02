import React from 'react';
import logo from './logo.svg';
import './App.css';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  return (
    <div className="App">
      <header className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">React-firstProject</p>
          <h1>Make your starter feel production ready</h1>
          <p className="hero__copy">
            A refreshed layout, bold typography, and interactive widgets give this
            starter kit a polished look without adding heavy dependencies.
          </p>
          <div className="hero__actions">
            <a
              className="button button--ghost"
              href="https://react.dev/learn"
              target="_blank"
              rel="noreferrer"
            >
              React docs
            </a>
            <a className="button button--solid" href="#counter">
              Try the counter
            </a>
          </div>
        </div>
        <div className="hero__visual">
          <img src={logo} className="App-logo" alt="React logo" />
          <span className="hero__badge">Fresh UI</span>
        </div>
      </header>

      <main className="dashboard">
        <section className="card welcome-card">
          <Greeting name="World" />
          <p className="card__support">
            Customize these tiles with your own data, quick stats, or onboarding hints.
            They scale gracefully on desktop and mobile alike.
          </p>
        </section>

        <section className="card counter-card" id="counter">
          <h2>Daily focus counter</h2>
          <p className="card__support">
            Keep quick score of anything that matters to you while exploring React.
          </p>
          <Counter />
        </section>
      </main>
    </div>
  );
}

export default App;
