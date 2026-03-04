'use client';

import { Button } from '@/components/ui/button';
/* eslint-disable react/jsx-props-no-spreading */

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { PATHS } from '@/constants/paths';
import { CompleteProfileValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { useRouter } from 'nextjs-toploader/app';
import { useCompleteProfileMutation } from '@/features/auth/queries';
import PhoneInput from '@/components/PhoneInput';

export default function CompleteProfileForm() {
  const form = useForm<CompleteProfileValues>({
    resolver: zodResolver(validation.completeProfile),
    defaultValues: { username: '', phoneNumber: '', dob: '' },
    criteriaMode: 'all',
  });
  const router = useRouter();
  const { alertApiError } = useHandleApiError();

  const { mutate: completeProfileMutation, isPending: completingProfile } =
    useCompleteProfileMutation();

  const onSubmit = form.handleSubmit((values) => {
    completeProfileMutation(
      { ...values },
      {
        onSuccess() {
          router.push(PATHS.LETS_GET_YOU_VERIFIED);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });

  return (
    <form onSubmit={onSubmit}>
      <div className="space-y-2.5">
        <Form {...form}>
          <FormField
            control={form.control}
            name="username"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Username</FormLabel>
                <FormControl {...field}>
                  <Input placeholder="Enter username" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div>
            <FormLabel htmlFor="phoneNumber">Whats App Phone</FormLabel>
            <FormField
              control={form.control}
              name="phoneNumber"
              render={() => (
                <FormItem>
                  <PhoneInput
                    defaultValue={form.getValues('phoneNumber')}
                    placeholder="WhatsApp phone number"
                    onChange={(phoneNumber) => {
                      form.setValue('phoneNumber', phoneNumber, { shouldValidate: true });
                    }}
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="dob"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Birthday</FormLabel>
                <FormControl {...field}>
                  <Input
                    type="date"
                    className="border border-input text-left ring-0 hover:border-primary-blue hover:ring-0 focus-visible:border-2 focus-visible:border-primary-blue focus-visible:ring-0"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>
      </div>

      <Button className="mt-5 w-full" isLoading={completingProfile} type="submit">
        Continue
      </Button>
    </form>
  );
}
