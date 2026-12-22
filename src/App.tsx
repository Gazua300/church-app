import React from 'react';
import GlobalState from './global/GlobalState';
import { AppRouter } from './routes/Router';

export const App: React.FC = () => {
  return (
    <GlobalState>
      <AppRouter />
    </GlobalState>
  );
};

export default App;