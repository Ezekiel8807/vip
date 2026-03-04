/* eslint-disable react/jsx-props-no-spreading */

'use client';

import { useEffect, useMemo } from 'react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useRouter, useSearchParams } from 'next/navigation';
import SectionHeader from '@/components/SectionHeader';
import { useUser } from '@/providers/UserProvider';
import { useForm } from 'react-hook-form';
import { UpdateProfileValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateProfileMutation } from '@/features/settings/hooks/useSettings';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { QUERY_KEYS } from '@/constants/queryKeys';
import Container from '@/components/Container';
import PhoneInput from '@/components/PhoneInput';

export default function Account() {
  const { user } = useUser();
  const isKycVerified = useMemo(
    () => user?.user?.level2VerificationStatus === 'verified',
    [user?.user?.level2VerificationStatus]
  );
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect');

  const form = useForm<UpdateProfileValues>({
    resolver: zodResolver(validation.updateProfile),
    defaultValues: {
      firstName: '',
      lastName: '',
      dob: '',
      phoneNumber: '',
      username: '',
    },
  });

  const router = useRouter();

  useEffect(() => {
    const { setValue } = form;
    if (user) {
      setValue('firstName', user.user.firstName, { shouldValidate: true });
      setValue('lastName', user.user.lastName, { shouldValidate: true });
    }
    if (user?.user?.userStates.hasUpdatedProfile) {
      setValue('username', user.user.userprofile.username || '', { shouldValidate: true });
      setValue('phoneNumber', user.user.userprofile.phone_number || '', { shouldTouch: true });
      setValue('dob', user.user.userprofile.dob?.split('T')[0] || '', { shouldValidate: true });
    }
  }, [form, user]);

  const { mutate: updateProfile, isPending: isUpdatingProfile } = useUpdateProfileMutation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { alertApiError } = useHandleApiError();
  const onSubmit = form.handleSubmit((values) => {
    updateProfile(
      { ...values },
      {
        onSuccess() {
          queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.getUser] });
          if (redirect) {
            toast({
              title: 'Profile updated',
              description: 'Please complete you level two to start trading',
            });
            router.push(redirect);
          } else {
            toast({
              title: 'Profile updated',
            });
          }
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });

  return (
    <Container>
      <SectionHeader title="Edit Profile" showBackButton />
      <div className="w-full rounded-xl bg-white pt-6 dark:bg-[#121212] sm:mt-8 sm:p-6 sm:dark:bg-[#0A0A0A] xl:max-w-[1068px]">
        <div className="flex flex-col justify-end gap-4 xl:mt-8 xl:flex-row-reverse xl:items-center xl:gap-20">
          <div>
            <div className="flex flex-1 flex-col items-center justify-center pt-8 md:pb-0 md:pt-0">
              <div className="grid size-[197px] place-content-center rounded-full bg-[#0053B4] text-2xl font-medium uppercase text-white">
                {user?.user?.firstName?.[0]}
                {user?.user?.lastName?.[0]}
              </div>
              <p>{user?.user?.userprofile.username}</p>
              <p className="mt-4 text-center text-2xl font-bold">
                {user?.user?.firstName} {user?.user?.lastName}
              </p>
              {/* <p className="mt-2 text-sm text-[#E0C224]">🔥 Master Trader</p>
              <p className="text-xs">878/1000</p> */}
            </div>
          </div>

          <form onSubmit={onSubmit} className="mx-auto w-full sm:px-6 md:max-w-[31.25rem] xl:mx-0">
            <div className="space-y-2.5">
              <Form {...form}>
                <div className="grid grid-cols-2 gap-2.5">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl {...field}>
                          <Input
                            placeholder="First Name"
                            readOnly={isKycVerified}
                            disabled={isKycVerified}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl {...field}>
                          <Input
                            placeholder="Surname"
                            readOnly={isKycVerified}
                            disabled={isKycVerified}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="space-y-0.5">
                  <span className="text-xs">Email</span>
                  <Input
                    disabled
                    readOnly
                    type="email"
                    placeholder="Enter valid email"
                    autoComplete="new-password"
                    value={user?.user?.email || ''}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Username</FormLabel>
                      <FormControl {...field}>
                        <Input placeholder="Username" disabled={isKycVerified} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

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
                          disabled={isKycVerified}
                        />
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
              </Form>
            </div>

            <div className="mx-auto mt-8 flex flex-col items-center gap-2">
              <Button isLoading={isUpdatingProfile} className="w-full max-w-96" type="submit">
                Update profile
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Container>
  );
}
