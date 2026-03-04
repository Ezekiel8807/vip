import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { useCallback, useState } from 'react';
import { axiosClient } from '@/lib/axiosClient';
import { AxiosError } from 'axios';
import { useToast } from './use-toast';

export default function useFileUpload() {
  const [progress, setProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const { toast } = useToast();

  const uploadFile = useCallback(
    async (file: File) => {
      setIsUploading(true);
      setProgress(0);
      const formData = new FormData();
      formData.append('file', file);
      try {
        const response = await axiosClient.post<{ fileUrl: string }>(
          API_ENDPOINTS.fileUpload,
          formData,
          {
            onUploadProgress: (progressEvent) => {
              const percentComplete = Math.round(
                (progressEvent.loaded * 100) / (progressEvent.total || 1)
              );
              setProgress(percentComplete);
            },
          }
        );
        return response.data.fileUrl;
      } catch (error) {
        const message =
          error instanceof AxiosError ? error.response?.data?.message : 'Failed to upload file';
        setProgress(0);
        toast({ title: 'Failed to upload file', description: message });
      } finally {
        setIsUploading(false);
      }
      return null;
    },
    [toast]
  );

  return { uploadFile, isUploading, progress };
}
