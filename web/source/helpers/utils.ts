import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function isPromise(
  func: () => void | Promise<void>,
): func is () => Promise<void> {
  if (func.constructor.name === 'AsyncFunction') {
    return true;
  }

  return false;
}

export function classNames(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
