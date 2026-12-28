import { Link } from 'react-router';

import ROUTES from 'constants/routes';

import styles from 'components/pages/PageNotFound/PageNotFound.module.css';

/**
 * Handle browser paths that do not match a registered route.
 *
 * @returns {React.JSX.Element} A missing-page notice with a link back to the home page.
 */
function PageNotFound() {
  return (
    <div className={styles.container}>
      <h1>Page not found</h1>
      <Link className={styles.homeLink} to={ROUTES.HOME}>
        Back to home
      </Link>
    </div>
  );
}

export default PageNotFound;
