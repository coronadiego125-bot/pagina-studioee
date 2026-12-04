import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// En producción el HTML ya viene prerenderizado (bueno para SEO); en desarrollo se monta desde cero.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
