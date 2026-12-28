import { useState } from 'react';
import { ArrowUpRight, Moon, Sun, BookOpen } from 'lucide-react';
import Commands from './Commands';
import Playground from './features/api/Playground';
import Layers from './Layers';

const repo = 'https://github.com/bhattaraib58/react-app-starter';

const stack = [
  ['React 19', 'https://react.dev', 'React'],
  ['JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', 'JavaScript'],
  ['Vite', 'https://vite.dev', 'Vite'],
  ['Vitest', 'https://vitest.dev', 'Vitest']
];

export default function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  function toggle() {
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }
  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <nav>
          <div className="brand">
            <img src="/stack.svg" alt="" width="30" />
            React Starter
          </div>
          <a href={repo + '#readme'}>
            <BookOpen />
            Docs
          </a>
          <a href={repo}>
            GitHub
            <ArrowUpRight />
          </a>
          <button aria-label="Toggle dark mode" aria-pressed={dark} onClick={toggle}>
            {dark ? <Sun /> : <Moon />}
          </button>
        </nav>
      </header>
      <main>
        <div className="hero">
          <div className="intro">
            <div className="eyebrow">
              <i /> PROJECT READY
            </div>
            <h1>
              React Starter<span>.</span>
            </h1>
            <p>
              Start building by editing <code>src/App.jsx</code>
            </p>
            <div className="stack">
              {stack.map(([name, url, icon]) => (
                <a key={name} href={url}>
                  <img width="19" height="19" src={'/' + icon + '.svg'} alt="" />
                  {name}
                </a>
              ))}
            </div>
          </div>
          <Layers />
        </div>
        <div className="panels">
          <Commands />
          <Playground />
        </div>
        <footer>
          React Starter <span>v1.0.0</span>
          <a href="https://github.com/bhattaraib58/nodejs-api-starter">
            Node.js API Starter <ArrowUpRight />
          </a>
        </footer>
      </main>
    </div>
  );
}
