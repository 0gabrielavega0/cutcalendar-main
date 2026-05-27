import './index.css'
import ReactDOM from 'react-dom/client';
import App from './App';
import { ReactKeycloakProvider } from '@react-keycloak/web';
import './index.css';
import keycloak from './auth/keycloack';
import ErrorBoundary from './errors/ErrorBoundary';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  // <StrictMode>
    <ErrorBoundary>
    <ReactKeycloakProvider authClient={keycloak}>
      <App />
    </ReactKeycloakProvider>
    </ErrorBoundary>
  // </StrictMode>
  );