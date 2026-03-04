import classNames from 'classnames';
import React, { DragEvent, forwardRef, useMemo, useState } from 'react';
import Cloud from '@/public/images/cloud.svg';
import useFileUpload from '@/hooks/useFileUpload';
import { useToast } from '@/hooks/use-toast';
import { File } from 'lucide-react';
import { FiLoader } from 'react-icons/fi';
import { MdClose } from 'react-icons/md';

interface DragAndDropUploadProps {
  onChange: (value: string) => void;
}

const DragAndDropUpload = forwardRef<HTMLDivElement, DragAndDropUploadProps>(
  ({ onChange }, ref) => {
    const [dragIsOver, setDragIsOver] = useState<boolean>(false);
    const [file, setFile] = useState<File | null>();
    const { uploadFile, progress, isUploading } = useFileUpload();
    const { toast } = useToast();

    const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragIsOver(true);
    };

    const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragIsOver(false);
    };

    const handleFile = async (fileInput: File) => {
      if (fileInput.size > 5 * 1024 * 1024) {
        toast({ title: 'File size must be less than 5MB' });
        return;
      }
      setFile(fileInput);
      const url = await uploadFile(fileInput);
      if (url) {
        onChange(url);
      }
    };

    const fileSize = useMemo(() => (file ? file.size / 1024 : 0), [file]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      event.preventDefault();
      const { files: uploadedFiles } = event.target;
      if (uploadedFiles?.length) {
        handleFile(uploadedFiles[0]);
      }
    };

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragIsOver(false);
      const droppedFiles = Array.from(event.dataTransfer.files);
      if (droppedFiles.length > 1) {
        toast({ title: 'Please upload files individually' });
      } else {
        handleFile(droppedFiles[0]);
      }
    };

    const handleDeleteFile = () => {
      setFile(null);
      onChange('');
    };

    return (
      <div>
        {file && (
          <div className="relative flex flex-col justify-between gap-4 rounded-xl bg-[#EEF1F7] p-4 pl-7 dark:bg-[#121212]">
            <div className="flex items-center">
              <div className="relative">
                <File size={50} className="text-gray-300" />
                <span className="absolute -left-2.5 bottom-2.5 rounded-md bg-red-500 px-1 text-sm uppercase text-white">
                  {file.type.split('/')[1]}
                </span>
              </div>
              <div className="space-y-2">
                <p>{file.name}</p>

                {isUploading && (
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-[#A9ACB4]">
                      {/* {Number(fileSize.toFixed(2)) * (progress / 100)} KB of {fileSize.toFixed(2)}{' '}
                      KB */}
                      {(fileSize * (progress / 100)).toFixed(2)} KB of {fileSize.toFixed(2)} KB
                    </p>
                    {isUploading && (
                      <div className="flex items-center gap-1.5">
                        <FiLoader className="animate-spin text-[#375EF9]" />
                        <span className="text-xs">Loading...</span>
                      </div>
                    )}
                  </div>
                )}
                {!isUploading && <p className="text-xs text-[#A9ACB4]">{fileSize.toFixed(2)} KB</p>}
              </div>
            </div>
            <button
              type="button"
              className="absolute right-3 top-3 rounded-full border border-black p-1 hover:bg-black hover:text-white dark:bg-black dark:hover:bg-slate-800"
              onClick={handleDeleteFile}
            >
              <MdClose />
            </button>
            <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#CBD0DC]">
              <span
                style={{ width: `${progress}%` }}
                className="absolute inset-y-0 left-0 bg-[#375EF9] transition-all duration-300"
              />
            </div>
          </div>
        )}
        {!file && (
          <div
            role="button"
            tabIndex={0}
            className={classNames(
              'relative mx-auto flex h-[12.9375rem] w-full flex-col items-center justify-center overflow-hidden rounded-xl border-[3px] border-dashed focus:border-primary-blue',
              dragIsOver ? 'border-primary-blue' : 'border-[#CBD0DC] dark:border-input'
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            ref={ref}
          >
            <Cloud />
            <p className="mt-6 font-medium">Choose a file or drag & drop it here</p>
            <p className="mt-2 text-xs text-[#A9ACB4]">JPEG, PNG and PDF, up to 5MB</p>

            <label
              htmlFor="idImage"
              className="primary-border mt-4 w-full max-w-[11.3125rem] cursor-pointer rounded-lg border px-4 py-2 text-center"
            >
              <input
                id="idImage"
                type="file"
                className="hidden"
                accept="image/jpeg,image/png,.pdf"
                onChange={handleFileChange}
              />
              <span className="font-medium">Browse File</span>
            </label>
          </div>
        )}
      </div>
    );
  }
);

DragAndDropUpload.displayName = 'DragAndDropUpload';

export default DragAndDropUpload;
