import { createRoot } from 'react-dom/client';

import { setupIntl } from '@/translations';

import { Routes } from './routes';

import '@/assets/styles/index.css';

const root = createRoot(document.getElementById('root') as HTMLElement);

setupIntl(localStorage.getItem('locale'));

function App() {
  return <Routes />;
}

root.render(<App />);
