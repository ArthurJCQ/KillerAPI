import { createRoot } from 'react-dom/client';

import { init18n } from '@/translations';

import { Routes } from './routes';

import '@/assets/styles/index.css';

init18n();

const root = createRoot(document.getElementById('root') as HTMLElement);

function App() {
  return <Routes />;
}

root.render(<App />);
