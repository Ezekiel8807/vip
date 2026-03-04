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
import { CreateAccountValues, validation } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useHandleApiError } from '@/hooks/useHandleApiError';
import { PasswordInput } from '@/components/PasswordInput';
import { useRouter } from 'nextjs-toploader/app';
import { useSignUpMutation } from '@/features/auth/queries';

interface CreateAccountFormProps {
  referralCode?: string;
}

export default function CreateAccountForm({ referralCode }: CreateAccountFormProps) {
  const form = useForm<CreateAccountValues>({
    resolver: zodResolver(validation.createAccount),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', referralCode },
    criteriaMode: 'all',
  });
  const router = useRouter();
  const { alertApiError } = useHandleApiError();

  const { mutate: signUp, isPending: isSignUpPending } = useSignUpMutation();

  const onSubmit = form.handleSubmit((data) => {
    signUp(
      { ...data },
      {
        onSuccess() {
          router.push(`${PATHS.VERIFY_EMAIL}?email=${data.email}`);
        },
        onError(error) {
          alertApiError(error);
        },
      }
    );
  });
  return (
    <form onSubmit={onSubmit} className="space-y-2.5">
      <Form {...form}>
        <div className="grid grid-cols-2 gap-2.5">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl {...field}>
                  <Input placeholder="First Name" />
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
                <FormLabel className="invisible">Full Name</FormLabel>
                <FormControl {...field}>
                  <Input placeholder="Surname" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl {...field}>
                <Input type="email" placeholder="Enter valid email" autoComplete="new-password" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl {...field}>
                <PasswordInput
                  listValidationErrors
                  placeholder="Create password"
                  autoComplete="new-password"
                />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="referralCode"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Referral Code (Optional)</FormLabel>
              <FormControl {...field}>
                <Input placeholder="Enter referral code" />
              </FormControl>
            </FormItem>
          )}
        />
        {/* <div>
          <FormLabel htmlFor="phone">Whats App Phone</FormLabel>
          <div className="grid grid-cols-[auto,1fr] gap-1">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="w-fit">
                  <FormControl {...field}>
                    <Input className="w-14" type="number" inputMode="numeric" placeholder="+234" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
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
        </div> */}
      </Form>

      <Button className="w-full" isLoading={isSignUpPending} type="submit">
        Create a free account
      </Button>
      <p className="mx-auto mt-3 max-w-[18.625rem] text-center text-sm">
        By creating an account, it means you have read our
        <Link
          target="_blank"
          href={PATHS.termsOfService}
          className="text-[#0053B4] hover:underline"
        >
          {' '}
          Terms of service
        </Link>{' '}
        and{' '}
        <Link target="_blank" href={PATHS.privacyPolicy} className="text-[#0053B4] hover:underline">
          Privacy Policy.
        </Link>
      </p>
      <p className="text-center text-sm">
        I have a Bpayex Account?{' '}
        <Link href={PATHS.login} className="font-bold text-primary-sky hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
