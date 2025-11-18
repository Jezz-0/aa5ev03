import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

/** @type {HTMLElement | null} */
const rootElement = document.getElementById('root');

if (rootElement === null) {
  throw new Error('No se encontró el contenedor principal con id "root".');
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

