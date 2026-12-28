import Commands from 'components/common/Commands';
import Playground from 'components/common/Playground';
import Layers from 'assets/iconComponents/Layers';
import reactIcon from 'assets/icons/React.svg';
import jsIcon from 'assets/icons/JavaScript.svg';
import viteIcon from 'assets/icons/Vite.svg';
import vitestIcon from 'assets/icons/Vitest.svg';

import styles from 'components/pages/Home/Home.module.css';

const stack = [
  ['React 19', 'https://react.dev', reactIcon],
  ['JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', jsIcon],
  ['Vite', 'https://vite.dev', viteIcon],
  ['Vitest', 'https://vitest.dev', vitestIcon]
];

/**
 * Introduce the starter and provide quick access to its development tools.
 *
 * @returns {React.JSX.Element} The home page with command shortcuts and the compact playground.
 */
export default function Home() {
  return (
    <>
      <div className={styles.hero}>
        <div className={styles.intro}>
          <div className={styles.eyebrow}>
            <i /> PROJECT READY
          </div>
          <h1>
            React Starter<span>.</span>
          </h1>
          <p>
            Start building by editing <code>Home.js</code>
          </p>
          <div className={styles.stack}>
            {stack.map(([name, url, icon]) => (
              <a key={name} href={url}>
                <img width="19" height="19" src={icon} alt="" />
                {name}
              </a>
            ))}
          </div>
        </div>
        <Layers className={styles.layers} />
      </div>
      <div className={styles.panels}>
        <Commands />
        <Playground />
      </div>
    </>
  );
}
