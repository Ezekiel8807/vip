/* eslint-disable react/jsx-props-no-spreading */

'use client';

import { PasswordInput } from '@/components/PasswordInput';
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
import { PATHS } from '@/constants/paths';
import { validation, type LoginValues } from '@/lib/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useHandleApiError } from '@/hooks/useHandleApiError';
// import { useRouter } from 'nextjs-toploader/app';;
// import { useLoginMutation } from '@/hooks/queries/authQueries';
// import Cookies from 'js-cookie';
// import { TOKEN_KEY } from '@/constants/tokenKey';
// import { setAuthToken } from '@/lib/cookiesUtils';
import { useTransition } from 'react';
import { login } from '@/features/auth/actions/auth';

export default function LoginForm() {
  const form = useForm<LoginValues>({
    resolver: zodResolver(validation.login),

    defaultValues: { email: '', password: '' },
  });

  const { alertApiError } = useHandleApiError();

  // const { mutate: loginMutation, isPending } = useLoginMutation();
  // const router = useRouter();

  // const onSubmit = form.handleSubmit(async (values: LoginValues) => {
  //   loginMutation(values, {
  //     onSuccess(res) {
  //       Cookies.set(TOKEN_KEY, res.data.token);
  //       router.refresh();
  //       router.push(PATHS.dashboard);
  //     },
  //     onError(error) {
  //       // eslint-disable-next-line no-console
  //       console.log('error', error);
  //       alertApiError(error);
  //     },
  //   });
  // });

  const [isPending, startTransition] = useTransition();

  const onSubmit = form.handleSubmit((values) => {
    startTransition(async () => {
      const { error } = await login({ ...values });
      if (error) {
        alertApiError(error);
      }
    });
  });

  return (
    <form onSubmit={onSubmit}>
      <div className="space-y-2.5">
        <Form {...form}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl {...field}>
                  <Input type="email" placeholder="Enter valid email" />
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
                  <PasswordInput placeholder="Create password" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </Form>
      </div>
      <div className="mt-2.5 space-y-5">
        <Link
          href={PATHS.forgotPassword}
          className="ml-auto block w-fit text-sm font-bold text-primary-sky hover:underline"
        >
          Forgot Password
        </Link>
        <Button className="mt w-full" type="submit" isLoading={isPending}>
          Login
        </Button>

        <p className="mt-10 text-center text-sm">
          I don&apos;t have a Bpayex Account?{' '}
          <Link href={PATHS.createAccount} className="font-bold text-primary-sky hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </form>
  );
}
