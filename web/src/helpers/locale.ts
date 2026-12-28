import { useSyncExternalStore } from 'react';

import { getLocale, type Locale, setLocale } from '@/paraglide/runtime';

type Listener = () => void;

const listeners = new Set<Listener>();

function subscribe(listener: Listener) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function changeLocale(locale: Locale) {
  setLocale(locale, { reload: false });
  listeners.forEach((listener) => listener());
}

export function useLocale() {
  return useSyncExternalStore(subscribe, getLocale);
}
