import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

// Auto-recover when an open tab navigates to a route whose hashed chunk changed after a deploy
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  const key = 'kipay_preload_reload';
  if (!sessionStorage.getItem(key)) {
    sessionStorage.setItem(key, '1');
    window.location.reload();
  }
});

// Clear reload guard after successful boot so future deploys can also recover
window.setTimeout(() => {
  try {
    sessionStorage.removeItem('kipay_preload_reload');
  } catch {
    // ignore storage restrictions
  }
}, 4000);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
