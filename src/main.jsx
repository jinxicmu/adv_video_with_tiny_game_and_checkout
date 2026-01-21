import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Global Error Handler for Mobile Debugging
window.onerror = function (message, source, lineno, colno, error) {
  const errorDiv = document.createElement('div');
  errorDiv.style.position = 'fixed';
  errorDiv.style.top = '0';
  errorDiv.style.left = '0';
  errorDiv.style.width = '100%';
  errorDiv.style.backgroundColor = 'red';
  errorDiv.style.color = 'white';
  errorDiv.style.zIndex = '9999';
  errorDiv.style.padding = '20px';
  errorDiv.style.fontSize = '12px';
  errorDiv.style.overflow = 'scroll';
  errorDiv.style.maxHeight = '50vh';
  errorDiv.innerText = `Error: ${message}\nSource: ${source}:${lineno}:${colno}\nStack: ${error?.stack}`;
  document.body.appendChild(errorDiv);
  return false;
};

try {
  const root = createRoot(document.getElementById('root'));
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
} catch (e) {
  console.error("Render Error:", e);
  const errorDiv = document.createElement('div');
  errorDiv.innerText = "Render Crash: " + e.message;
  document.body.appendChild(errorDiv);
}
