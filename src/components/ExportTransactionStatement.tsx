/* eslint-disable react/jsx-props-no-spreading */
import React, { useEffect, useState } from 'react';
import useDetectClickOut from '@/hooks/useDetectClickOut';
import { useToast } from '@/hooks/use-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ExportTransactionsValues, validation } from '@/lib/validation';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import dayjs from 'dayjs';
import { useGenerateStatement } from '@/hooks/queries';
import { useParams } from 'next/navigation';
import { Button } from './ui/button';

export default function ExportTransactionStatement() {
  const { assetName } = useParams<{ assetName: CoinType }>();
  const [triggerExport, setTriggerExport] = useState<boolean>(false);
  const { triggerRef, nodeRef, open, setOpen } = useDetectClickOut<HTMLFormElement>();
  const { toast } = useToast();
  const form = useForm<ExportTransactionsValues>({
    resolver: zodResolver(validation.exportTransactions),
    defaultValues: {
      startDate: dayjs().startOf('year').format('YYYY-MM-DD'),
      endDate: dayjs().format('YYYY-MM-DD'),
    },
    mode: 'onChange',
  });
  const { data: exportStatement, isLoading: isGenerating } = useGenerateStatement({
    startDate: dayjs(form.watch('startDate')).format('YYYY-MM-DD'),
    endDate: dayjs(form.watch('endDate')).format('YYYY-MM-DD'),
    asset: assetName as CoinType,
    enabled: triggerExport,
  });

  const handleExportStatement = form.handleSubmit(() => {
    setTriggerExport(true);
  });

  useEffect(() => {
    if (exportStatement) {
      toast({
        title: 'Exported successfully',
        description: 'You would receive an email shortly',
      });
      setTriggerExport(false);
      setOpen(false);
    }
  }, [exportStatement, setOpen, toast]);

  return (
    <div>
      <button
        type="button"
        className="block text-xs text-primary-blue underline disabled:cursor-progress dark:text-primary-sky"
        ref={triggerRef}
      >
        Generate Statement
      </button>

      {open && (
        <form
          ref={nodeRef}
          onSubmit={handleExportStatement}
          className="primary-border absolute right-0 top-[calc(100%+1rem)] rounded-md border bg-white p-3 shadow-md dark:bg-[#0A0A0A]"
        >
          <p className="mb-3 text-xs font-semibold">Generate Transaction Statement</p>
          <Form {...form}>
            <div className="flex gap-2">
              <div className="flex items-center gap-2">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl {...field}>
                        <Input type="date" className="w-30" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date</FormLabel>
                      <FormControl {...field}>
                        <Input type="date" className="w-30" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <Button
              isLoading={isGenerating}
              type="submit"
              className="ml-auto mt-4 block w-20 rounded-md"
            >
              Generate
            </Button>
          </Form>
        </form>
      )}
    </div>
  );
}
