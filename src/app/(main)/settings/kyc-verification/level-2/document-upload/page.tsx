/* eslint-disable react/jsx-props-no-spreading */

'use client';

import DragAndDropUpload from '@/components/DragAndDropUpload';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PATHS } from '@/constants/paths';
import { useKycThree } from '@/features/settings/providers/KycLevelThreeProvider';
import { GovernmentIdUploadValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'nextjs-toploader/app';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

// import { useEffect } from 'react';

const idTypeOptions: { label: string; value: string }[] = [
  {
    label: 'NIN',
    value: 'nin',
  },
  {
    label: 'Passport',
    value: 'passport',
  },
  {
    label: "Driver's License",
    value: 'drivers_license',
  },
];

const KEYBOARD_KEYS = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight'];

export default function GovernmentIdUpload() {
  const { kycData, setKycData } = useKycThree();
  const router = useRouter();
  const form = useForm<GovernmentIdUploadValues>({
    resolver: zodResolver(validation.governmentIdUpload),
    defaultValues: { idType: '', idNumber: '', idImage: '' },
  });

  const onSubmit = form.handleSubmit((data) => {
    setKycData({
      idType: data.idType,
      idNumber: data.idNumber,
      idImage: data.idImage,
      userImage: '',
    });
    router.push(PATHS.kycVerification.livenessCheck);
  });

  useEffect(() => {
    if (kycData?.idNumber) {
      form.setValue('idNumber', kycData.idNumber, { shouldValidate: true });
    }
  }, [form, kycData?.idNumber]);

  return (
    <form onSubmit={onSubmit}>
      <div className="space-y-4">
        <Form {...form}>
          <FormField
            control={form.control}
            name="idType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Select ID Type</FormLabel>
                <Select
                  onValueChange={(value) => {
                    field.onChange(value || kycData?.idType);
                  }}
                  value={field.value}
                >
                  <FormControl {...field}>
                    <SelectTrigger ref={field.ref} className="w-full bg-white dark:bg-[#0A0A0A]">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      {idTypeOptions.map((option, index) => (
                        <SelectItem key={option.value} value={option.value} disabled={index !== 0}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />

          {/* <> */}
          <FormField
            control={form.control}
            name="idNumber"
            render={({ field }) => (
              <FormItem>
                <div className="flex items-center gap-1">
                  <FormLabel>ID Number</FormLabel> <span className="text-red-600">*</span>
                </div>
                <FormControl {...field}>
                  <Input
                    type="text"
                    inputMode="numeric"
                    maxLength={11}
                    placeholder="Enter your ID number"
                    value={field.value}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      field.onChange(value);
                    }}
                    onPaste={(e) => {
                      e.preventDefault();
                      const pastedText = e.clipboardData.getData('text');
                      const cleanedText = pastedText.replace(/\D/g, '');
                      field.onChange(cleanedText);
                    }}
                    onKeyDown={(e) => {
                      if (e.ctrlKey || e.metaKey) {
                        return;
                      }
                      if (KEYBOARD_KEYS.includes(e.key)) {
                        return;
                      }
                      if (!/^\d$/.test(e.key)) {
                        e.preventDefault();
                      }
                    }}
                  />
                </FormControl>

                {/* <FormLabel>Select ID Type</FormLabel>
                <Select
                  onValueChange={(value) => {
                    field.onChange(value || kycData?.idType);
                  }}
                  value={field.value}
                >
                  <FormControl {...field}>
                    <SelectTrigger ref={field.ref} className="w-full bg-white dark:bg-[#0A0A0A]">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectGroup>
                      {idTypeOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select> */}
                {/* */}
              </FormItem>
            )}
          />
          {/* <span className="text-[10px] text-black/50 dark:text-white/50 sm:text-xs">
              Your National Identification Number (NIN) is an 11-digits unique identifier
            </span> */}
          {/* </> */}

          <FormField
            control={form.control}
            name="idImage"
            render={({ field }) => (
              <FormItem>
                {/* <FormLabel>Upload a picture or file of your Government ID </FormLabel> */}
                <div className="flex items-center gap-1">
                  <FormLabel>Upload ID Document </FormLabel>
                  <span className="text-red-600">*</span>
                </div>
                <FormControl {...field}>
                  <DragAndDropUpload ref={field.ref} onChange={field.onChange} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>
      </div>

      {/* <div className="mt-2 flex gap-2">
        <MdError className="text-grey-3" />
        <div>
          <p className="text-10 text-grey-3">
            Your Information is only going to be used for identity verification.
          </p>
          <Link
            href={PATHS.dashboard}
            className="text-10 text-primary-blue underline dark:text-primary-sky"
          >
            {' '}
            See why we need it
          </Link>
        </div>
      </div> */}

      <div className="mt-8 flex justify-end gap-2">
        <Button
          onClick={() => router.back()}
          type="button"
          variant="off-white"
          className="hidden w-[10rem] sm:block"
        >
          Cancel
        </Button>

        <Button type="submit" className="w-full sm:w-[10rem]">
          Continue
        </Button>
      </div>
    </form>
  );
}
