import ApiExample from 'components/common/ApiExample';
import styles from 'components/pages/Home/Home.module.css';

/**
 * Introduce the starter and demonstrate its API client and query setup.
 *
 * @returns {React.JSX.Element} The starter introduction and public API example.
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
        </div>
      </div>
      <ApiExample />
    </>
  );
}
