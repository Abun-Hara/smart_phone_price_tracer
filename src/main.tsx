import React from 'react';
import ReactDOM from 'react-dom/client';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import AuthApp from './RouterApp';
import { AuthProvider } from './context/AuthContext';
import './index.css';

config.autoAddCss = false;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <AuthApp />
    </AuthProvider>
  </React.StrictMode>
);
