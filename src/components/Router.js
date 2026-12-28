import { BrowserRouter, Route, Routes } from 'react-router';

import ROUTES from 'constants/routes';

import Home from 'components/pages/Home';
import AppPortal from 'components/AppPortal';
import PageNotFound from 'components/pages/PageNotFound';

/**
 * Match the browser URL to a page inside the shared application layout.
 *
 * @returns {React.JSX.Element} The browser router with a fallback for unknown paths.
 */
function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppPortal />}>
          <Route path={ROUTES.HOME} element={<Home />} />
          <Route path={ROUTES.PAGE_NOT_FOUND} element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default Router;
