import { createRoot } from 'react-dom/client';

import { init18n } from '@/translations';

import { Routes } from './routes';

import '@/assets/styles/index.css';

init18n();

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Missing #root element');
}

const root = createRoot(rootElement);

function App() {
  return <Routes />;
}

root.render(<App />);
