/* eslint-disable no-console */

'use server';

import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { BASE_URL } from '@/constants/baseUrl';
// import { setAuthToken } from '@/lib/cookiesUtils';
import { isJsonResponse } from '@/lib/utils';
import { LoginValues, VerifyLoginTwoFaValues } from '@/lib/validation';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { TOKEN_KEY } from '@/constants/tokenKey';
import { PATHS } from '@/constants/paths';
import { isRedirectError } from 'next/dist/client/components/redirect-error';

export async function login(credentials: LoginValues): Promise<{ error?: string }> {
  try {
    const { email, password } = credentials;

    const res = await fetch(`${BASE_URL}/${API_ENDPOINTS.login}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const error = isJsonResponse(res) ? await res.json() : { message: 'Unknown error occurred' };
      return { error: error?.message || 'There was an error logging in' };
    }

    const data: LoginResponse = isJsonResponse(res) ? await res.json() : null;

    console.log('data', data);

    if (!data) {
      return { error: 'There was an error logging you in"' };
    }

    if (
      data.message.includes(
        'An authentication token has been sent to your email to continue your login.'
      )
    ) {
      return redirect(PATHS.emailTwoFa(email));
    }
    if (data.message.includes('Enter your 2FA token')) {
      return redirect(PATHS.googleAuthenticatorTwoFa(email));
    }

    if (!data.data.data.email_confirmed)
      redirect(`${PATHS.VERIFY_EMAIL}?email=${data.data.data.email}`);

    // setAuthToken(data.data.token);
    (await cookies()).set(TOKEN_KEY, data.data.token);

    return redirect(PATHS.dashboard);
  } catch (error) {
    console.log(error);
    if (isRedirectError(error)) throw error;
    console.error('Unexpected error during login:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}

export async function verifyEmail(otp: string): Promise<{ error?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/${API_ENDPOINTS.verifyOtp}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ otp }),
    });

    if (!res.ok) {
      const error = isJsonResponse(res) ? await res.json() : { message: 'Unknown error occurred' };

      return { error: error?.message || 'There was an error verifying your OTP' };
    }

    const data: LoginResponse = isJsonResponse(res) ? await res.json() : null;

    if (!data) {
      return { error: 'There was an error verifying your OTP' };
    }

    // setAuthToken(data.data.token);
    (await cookies()).set(TOKEN_KEY, data.data.token);

    return redirect(PATHS.completeProfile);
  } catch (error) {
    console.log('error', error);
    if (isRedirectError(error)) throw error;
    console.error('Unexpected error during OTP verification:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}

export async function verifyLogin(values: VerifyLoginTwoFaValues): Promise<{ error?: string }> {
  try {
    const { otp, email } = values;

    const res = await fetch(`${BASE_URL}/${API_ENDPOINTS.verifyLoginTwoFa}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ otp, email }),
    });

    if (!res.ok) {
      const error = isJsonResponse(res) ? await res.json() : { message: 'Unknown error occurred' };

      return { error: error?.message || 'There was an error verifying your OTP' };
    }

    const data: LoginResponse = isJsonResponse(res) ? await res.json() : null;

    if (!data) {
      return { error: 'There was an error verifying your OTP' };
    }

    // setAuthToken(data.data.token);
    (await cookies()).set(TOKEN_KEY, data.data.token);

    return redirect(PATHS.dashboard);
  } catch (error) {
    if (isRedirectError(error)) throw error;
    console.error('Unexpected error during OTP verification:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
