import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Application entry point. It mounts the React component tree into the root DOM node.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
