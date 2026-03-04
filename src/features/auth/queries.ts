import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { axiosClient } from '@/lib/axiosClient';
import {
  CompleteProfileValues,
  CreateAccountValues,
  ForgotPasswordValues,
  LoginValues,
  ResetPasswordValues,
} from '@/lib/validation';
import { useMutation } from '@tanstack/react-query';

const signUp = async (payload: CreateAccountValues) => {
  const res = await axiosClient.post(API_ENDPOINTS.signUp, payload);
  return res.data;
};

const verifyOtp = async (payload: VerifyOtpPayload): Promise<VerifyEmailResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.verifyOtp, payload);
  return res.data;
};

const sendOtp = async (payload: SendOtpPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.sendOtp, payload);
  return res.data;
};

const completeProfile = async (payload: CompleteProfileValues) => {
  const res = await axiosClient.post(API_ENDPOINTS.completeProfile, payload);
  return res.data;
};

const login = async (payload: LoginValues): Promise<LoginResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.login, payload);
  return res.data;
};

const forgotPassword = async (payload: ForgotPasswordValues): Promise<ForgotPasswordReponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.forgotPassword, payload);
  return res.data;
};
const resetPassword = async ({
  id,
  token,
  payload,
}: {
  id: string;
  token: string;
  payload: Omit<ResetPasswordValues, 'confirmPassword'>;
}) => {
  const res = await axiosClient.post(API_ENDPOINTS.resetPassword({ id, token }), payload);
  return res.data;
};

const useSignUpMutation = () =>
  useMutation({
    mutationFn: signUp,
  });

const useVerifyOtpMutation = () => useMutation({ mutationFn: verifyOtp });

const useSendOtpMutation = () => useMutation({ mutationFn: sendOtp });

const useLoginMutation = () =>
  useMutation({
    mutationFn: login,
  });

const useForgotPasswordMutation = () =>
  useMutation({
    mutationFn: forgotPassword,
  });

const useResetPasswordMutation = () =>
  useMutation({
    mutationFn: resetPassword,
  });

const useCompleteProfileMutation = () => useMutation({ mutationFn: completeProfile });

export {
  useSignUpMutation,
  useVerifyOtpMutation,
  useCompleteProfileMutation,
  useSendOtpMutation,
  useLoginMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
};
