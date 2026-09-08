import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { AuthProvider } from './context/AuthContext';
import { PropertyProvider } from './context/PropertyContext';
import { LanguageProvider } from './context/LanguageContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <PropertyProvider>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </PropertyProvider>
    </AuthProvider>
  </StrictMode>,
);
