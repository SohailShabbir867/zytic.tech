import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/index.css';

const root = document.getElementById('root');

function AppReady() {
  useEffect(() => {
    window.dismissZyticLoader?.();
  }, []);
  return <App />;
}

const app = (
  <React.StrictMode>
    <AppReady />
  </React.StrictMode>
);

if (root.firstElementChild) ReactDOM.hydrateRoot(root, app);
else ReactDOM.createRoot(root).render(app);
