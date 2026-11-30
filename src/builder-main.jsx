import React from 'react';
import { createRoot } from 'react-dom/client';
import Builder from './Builder.jsx';
import './builder.css';
import { initTracker } from './track.js';

window.__fsBuilderBase = '/builder';
window.__fsHome = '/';
initTracker('builder');
createRoot(document.getElementById('root')).render(<Builder />);
