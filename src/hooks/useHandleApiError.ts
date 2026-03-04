import { useCallback } from 'react';
import { useToast } from './use-toast';

const DEFAULT_MESSAGE = 'Oops! Something went wrong!\nTry again later.';

export const useHandleApiError = () => {
  const { toast } = useToast();
  const getApiError = useCallback((error: unknown) => {
    if (!error || typeof error !== 'object') return DEFAULT_MESSAGE;

    if (
      'response' in error &&
      typeof error.response === 'object' &&
      error.response &&
      'data' in error.response &&
      typeof error.response.data === 'object' &&
      error.response.data &&
      'message' in error.response.data
    ) {
      if (typeof error.response?.data?.message === 'string') {
        return error?.response?.data?.message;
      }
      if (Array.isArray(error?.response?.data?.message)) {
        const text = error?.response?.data?.message?.join('\n');
        return text;
      }
    }
    if ('message' in error && error.message === 'Network Error') {
      return 'Network Error!\nPlease check your connection.';
    }
    return DEFAULT_MESSAGE;
  }, []);

  const alertApiError = useCallback(
    (error: unknown) => {
      if (typeof error === 'string') {
        return toast({ title: error, variant: 'destructive' });
      }
      if (!error || typeof error !== 'object') return DEFAULT_MESSAGE;

      if (
        'response' in error &&
        typeof error.response === 'object' &&
        error.response &&
        'data' in error.response &&
        typeof error.response.data === 'object' &&
        error.response.data &&
        'message' in error.response.data
      ) {
        if (typeof error.response?.data?.message === 'string') {
          return toast({ title: error?.response?.data?.message, variant: 'destructive' });
        }
        if (Array.isArray(error?.response?.data?.message)) {
          const text = error?.response?.data?.message?.join('\n');
          return toast({ title: 'Multiple errors!', description: text, variant: 'destructive' });
        }
      }

      return toast({
        title: 'Opps! Something went wrong',
        description: 'Please try again!',
        variant: 'destructive',
      });
    },
    [toast]
  );

  return { alertApiError, getApiError };
};
