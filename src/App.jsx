import 'styles/reset.css';
import '@fontsource-variable/inter/index.css';
import 'styles/globalStyle.css';
import 'styles/textStyle.css';

import { QueryClientProvider } from '@tanstack/react-query';

import queryClient from 'utilities/queryClient';
import Router from 'components/Router';

/**
 * Provide a single query cache across page changes.
 *
 * @returns {React.JSX.Element} The application router wrapped in the query provider.
 */
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}

export default App;
