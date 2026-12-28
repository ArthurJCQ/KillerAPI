import { createRoot } from 'react-dom/client';

import { Routes } from './routes';

import '@/assets/styles/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Missing #root element');
}

const root = createRoot(rootElement);

function App() {
  return <Routes />;
}

root.render(<App />);
