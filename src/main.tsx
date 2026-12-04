import { createRoot } from 'react-dom/client';
import './index.css';
import Landing from '@/landing/Landing';
import { initTracker } from './track.js';

initTracker('landing');
createRoot(document.getElementById('root')!).render(<Landing />);
