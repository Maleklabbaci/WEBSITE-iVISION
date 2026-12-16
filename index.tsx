import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import './design-system.css';
import './blue-crystal-overrides.css';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const app = <React.StrictMode><App /></React.StrictMode>;

// Le build contient du HTML pré-rendu ; en développement, le conteneur reste vide.
if (rootElement.hasChildNodes()) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
