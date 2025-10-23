import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';

import { QueryConfig } from '@/constants/config';
import { setupIntl } from '@/translations';

import { Routes } from './routes';

import '@/assets/styles/index.css';

const root = createRoot(document.getElementById('root') as HTMLElement);

setupIntl(localStorage.getItem('locale'));

function App() {
  const queryClient = new QueryClient(QueryConfig);

  return (
    <QueryClientProvider client={queryClient}>
      <Routes />
    </QueryClientProvider>
  );
}

root.render(<App />);
