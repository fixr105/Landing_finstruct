import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './app.css';
import { initTracker } from './track.js';

const BASE = import.meta.env.BASE_URL;
window.__fsBuilderBase = BASE + 'builder';
window.__fsHome = BASE;
initTracker('landing');
createRoot(document.getElementById('root')).render(<App />);
