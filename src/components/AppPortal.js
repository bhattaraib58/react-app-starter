import { useState } from 'react';
import { Link, Outlet } from 'react-router';
import { ArrowUpRight, Moon, Sun, BookOpen } from 'lucide-react';

import appConfig from 'appConfig';
import ROUTES from 'constants/routes';
import logo from 'assets/icons/stack.svg';

import styles from 'components/AppPortal.module.css';

const frontendRepo = 'https://github.com/bhattaraib58/react-app-starter';
const backendRepo = 'https://github.com/bhattaraib58/nodejs-api-starter';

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
            {appConfig.app.name}
          </Link>
          <a href={frontendRepo + '#readme'} target="_blank" rel="noopener noreferrer">
            <BookOpen />
            Docs
          </a>
          <a href={frontendRepo} target="_blank" rel="noopener noreferrer">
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
          {appConfig.app.name} <span>v{appConfig.app.version}</span>
          <a href={backendRepo} target="_blank" rel="noopener noreferrer">
            Node.js API Starter <ArrowUpRight />
          </a>
        </footer>
      </main>
    </div>
  );
}

export default AppPortal;
