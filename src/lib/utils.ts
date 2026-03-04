import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isJsonResponse = (response: Response) =>
  response.headers.get('content-type')?.includes('application/json');
