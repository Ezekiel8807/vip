/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react';
import useDetectClickOut from '@/hooks/useDetectClickOut';
import { axiosClient } from '@/lib/axiosClient';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { buildQueryString } from '@/lib/helpers/buildQueryString';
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
import { useParams } from 'next/navigation';
import { Button } from './ui/button';

export default function ExportHistory() {
  const { assetName } = useParams<{ assetName?: CoinType }>();
  const [isExporting, setIsExporting] = useState<boolean>(false);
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

  const handleDownload = async (startDate: string, endDate: string) => {
    setIsExporting(true);
    try {
      const response = await axiosClient.get(
        buildQueryString(API_ENDPOINTS.exportTransactions, {
          category: 'sell',
          startDate: dayjs(startDate).format('YYYY-MM-DD'),
          endDate: dayjs(endDate).format('YYYY-MM-DD'),
        }),
        {
          responseType: 'blob',
        }
      );
      const blob = new Blob([response.data], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = `${assetName ? `${assetName}` : 'sell'}_history_${startDate}_${endDate}.xlsx`;
      link.click();
      window.URL.revokeObjectURL(link.href);
      setOpen(false);
      toast({
        title: 'Download started',
        description: 'Your transaction history has been downloaded',
      });
    } catch (error) {
      toast({
        title: 'Something went wrong',
        description: 'Please try again',
      });
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportHistory = form.handleSubmit((data) => {
    handleDownload(data.startDate, data.endDate);
  });

  return (
    <div>
      <button
        type="button"
        className="block text-xs text-primary-blue underline disabled:cursor-progress dark:text-primary-sky"
        ref={triggerRef}
      >
        Export History
      </button>

      {open && (
        <form
          ref={nodeRef}
          onSubmit={handleExportHistory}
          className="primary-border absolute right-0 top-[calc(100%+1rem)] rounded-md border bg-white p-3 shadow-md dark:bg-[#0A0A0A]"
        >
          <p className="mb-3 text-xs font-semibold">Export Transaction History</p>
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
                        <Input
                          type="date"
                          className="w-30 border border-input text-left ring-0 hover:border-primary-blue hover:ring-0 focus-visible:border-2 focus-visible:border-primary-blue focus-visible:ring-0"
                        />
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
                        <Input
                          type="date"
                          className="w-30 border border-input text-left ring-0 hover:border-primary-blue hover:ring-0 focus-visible:border-2 focus-visible:border-primary-blue focus-visible:ring-0"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <Button
              isLoading={isExporting}
              type="submit"
              className="ml-auto mt-4 block w-20 rounded-md"
            >
              Export
            </Button>
          </Form>
        </form>
      )}
    </div>
  );
}
