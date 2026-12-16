import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { GraphicsErrorBoundary } from './components/ui/GraphicsErrorBoundary';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <GraphicsErrorBoundary>
      <App />
    </GraphicsErrorBoundary>
  </React.StrictMode>,
);
