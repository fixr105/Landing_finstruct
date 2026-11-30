import React from 'react';
import { createRoot } from 'react-dom/client';
import Builder from './Builder.jsx';
import './builder.css';
import { initTracker } from './track.js';

const BASE = import.meta.env.BASE_URL;
window.__fsBuilderBase = BASE + 'builder';
window.__fsHome = BASE;
initTracker('builder');
createRoot(document.getElementById('root')).render(<Builder />);
