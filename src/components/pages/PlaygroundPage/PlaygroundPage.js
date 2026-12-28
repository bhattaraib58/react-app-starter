import { Link } from 'react-router';

import ROUTES from 'constants/routes';
import Playground from 'components/common/Playground';

import styles from 'components/pages/PlaygroundPage/PlaygroundPage.module.css';

/**
 * Open the playground as a dedicated page with request timeout controls.
 *
 * @returns {React.JSX.Element} The expanded playground and a link back to the home page.
 */
function PlaygroundPage() {
  return (
    <div className={styles.container}>
      <Link to={ROUTES.HOME}>← Home</Link>
      <Playground expanded />
    </div>
  );
}

export default PlaygroundPage;
