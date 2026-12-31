import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/archivo/wdth.css';
import './styles.css';
import { App } from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// Published pages arrive with their HTML already rendered; the dev server's do not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
