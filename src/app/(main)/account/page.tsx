/* eslint-disable react/jsx-props-no-spreading */

'use client';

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
import { PATHS } from '@/constants/paths';
import { removeAuthToken } from '@/lib/cookiesUtils';
import { useRouter, useSearchParams } from 'next/navigation';
import SectionHeader from '@/components/SectionHeader';
import { useUser } from '@/providers/UserProvider';
import { useForm } from 'react-hook-form';
import { UpdateProfileValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useMemo, useState } from 'react';
import { useUpdateProfileMutation } from '@/features/settings/hooks/useSettings';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { QUERY_KEYS } from '@/constants/queryKeys';
import Container from '@/components/Container';

export default function Account() {
  const { user } = useUser();
  const isKycVerified = useMemo(
    () => user?.user?.level2VerificationStatus === 'verified',
    [user?.user?.level2VerificationStatus]
  );
  const [countryCodeValue, setCountryCodeValue] = useState<string>('');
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
  const handleSignOut = () => {
    removeAuthToken();
    router.push(PATHS.login);
  };

  useEffect(() => {
    const { setValue } = form;
    if (user) {
      setValue('firstName', user.user.firstName, { shouldValidate: true });
      setValue('lastName', user.user.lastName, { shouldValidate: true });
    }
    if (user?.user?.userStates.hasUpdatedProfile) {
      setValue('username', user.user.userprofile.username || '', { shouldValidate: true });
      setValue('phoneNumber', user.user.userprofile.phone_number || '', { shouldValidate: true });
      setValue('dob', user.user.userprofile.dob?.split('T')[0] || '', { shouldValidate: true });
    }
  }, [form, user]);

  const handleCountryCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value === '') {
      setCountryCodeValue('+234');
    } else setCountryCodeValue(value.slice(0, 3));
  };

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
    <Container className="px-0 sm:bg-white md:bg-[#f4f4f4] md:px-6">
      <SectionHeader title="Account" className="hidden md:block" />
      <div className="w-full rounded-xl bg-white md:mt-8 md:max-w-[1068px] md:p-6">
        <p className="hidden text-sm font-bold md:block">Edit Profile</p>
        <div className="flex flex-col justify-end gap-4 md:mt-8 md:flex-row-reverse md:items-center md:gap-20">
          <div className="rounded-b-3xl bg-black px-6 md:bg-white md:px-0">
            <SectionHeader title="Account" className="text-white md:hidden" />
            <div className="flex flex-1 flex-col items-center justify-center pb-20 pt-8 md:pb-0 md:pt-0">
              <div className="grid size-14 place-content-center rounded-full bg-[#0053B4] text-2xl font-medium uppercase text-white md:size-[197px]">
                {user?.user?.firstName?.[0]}
                {user?.user?.lastName?.[0]}
              </div>
              <p className="mt-4 text-center text-2xl font-bold text-white md:text-black">
                {user?.user?.firstName} {user?.user?.lastName}
              </p>
              {/* <p className="mt-2 text-sm text-[#E0C224]">🔥 Master Trader</p>
              <p className="text-xs">878/1000</p> */}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="mx-auto w-full px-6 md:mx-0 md:max-w-[31.25rem] md:px-0"
          >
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
                        <Input placeholder="Username" />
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
                  <div className="grid grid-cols-[auto,1fr] gap-1">
                    <Input
                      className="w-14"
                      type="number"
                      inputMode="numeric"
                      placeholder="+234"
                      onChange={handleCountryCodeChange}
                      value={countryCodeValue}
                    />
                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl {...field}>
                            <Input type="number" inputMode="numeric" placeholder="WhatsApp Phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </Form>
            </div>

            <div className="mx-auto mt-8 flex flex-col items-center gap-2">
              <Button isLoading={isUpdatingProfile} className="w-full max-w-96" type="submit">
                Update profile
              </Button>
              <Button
                type="button"
                onClick={handleSignOut}
                className="w-full max-w-96 bg-off-white text-tertiary-red hover:bg-tertiary-red hover:text-white xl:hidden"
              >
                Sign out
              </Button>
            </div>
          </form>
        </div>
      </div>
    </Container>
  );
}
