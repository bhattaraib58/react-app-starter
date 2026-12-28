import { useState } from 'react';
import { ArrowUpRight, Moon, Sun, BookOpen } from 'lucide-react';
import { Link, Outlet } from 'react-router';

import ROUTES from 'constants/routes';
import logo from 'assets/icons/stack.svg';

import styles from 'components/AppPortal.module.css';

const repo = 'https://github.com/bhattaraib58/react-app-starter';

/**
 * Apply the saved theme and render the current page inside the shared layout.
 *
 * @returns {React.JSX.Element} Navigation, the active route outlet and the footer.
 */
function AppPortal() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');

  /**
   * Switch between light and dark mode and persist the selection in local storage.
   *
   * @returns {void}
   */
  function toggle() {
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    setDark(!dark);
  }

  return (
    <div className={styles.layout} data-theme={dark ? 'dark' : 'light'}>
      <header>
        <nav>
          <Link className={styles.brand} to={ROUTES.HOME}>
            <img src={logo} alt="" width="30" />
            React Starter
          </Link>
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
        <Outlet />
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

export default AppPortal;
