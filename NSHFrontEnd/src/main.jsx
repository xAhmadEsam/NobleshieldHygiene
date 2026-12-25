import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'lenis/dist/lenis.css';
import './i18n/index.js';
import '../indexStyle.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import App from './app/App.jsx';
import AdminLoginPage from './pages/admin/AdminLoginPage.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);