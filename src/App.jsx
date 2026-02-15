import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SpaceProvider } from './context/SpaceContext';
import AppRoutes from './routes/AppRoutes';

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SpaceProvider>
          <AppRoutes />
        </SpaceProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
