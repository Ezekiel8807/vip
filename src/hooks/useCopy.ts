import { useToast } from './use-toast';

export const useCopy = () => {
  const { toast } = useToast();

  const copy = (value: string | undefined) => {
    if (value) {
      window.navigator.clipboard.writeText(value);
      toast({ title: 'Copied', duration: 2000 });
    }
  };

  return { copy };
};
