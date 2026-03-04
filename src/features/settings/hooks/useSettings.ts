import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { axiosClient } from '@/lib/axiosClient';
import { BvnVerificationValues, ChangePinValues } from '@/lib/validation';
import { useMutation, useQuery } from '@tanstack/react-query';

const getBanks = async (): Promise<GetBanksResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getBanks);
  return res.data;
};
const getUserBanks = async (): Promise<GetUserBanksResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getUserBanks);
  return res.data;
};

const validateAccountNumber = async (
  payload: ValidateAccountNumberPayload
): Promise<ValidateAccountNumberResponse> => {
  const res = await axiosClient.post(API_ENDPOINTS.validateAccountNumber, payload);
  return res.data;
};

const selectPreferredAccount = async (id: string) => {
  const res = await axiosClient.patch(API_ENDPOINTS.selectPreferredBanks(id));
  return res.data;
};

const addBankAccount = async (payload: AddBankAccountPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.addBankDetails, payload);
  return res.data;
};
const addBusinessBankAccount = async (payload: AddBusinessBankAccountPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.addBusinessBankAccount, payload);
  return res.data;
};

const getUserBank = async (id: string): Promise<GetUserBankResponse> => {
  const res = await axiosClient.get(API_ENDPOINTS.getUserBank(id));
  return res.data;
};
const deleteBankAccount = async (id: string) => {
  const res = await axiosClient.delete(API_ENDPOINTS.deleteBankAccount(id));
  return res.data;
};

const bvnVerification = async (payload: BvnVerificationValues) => {
  const res = await axiosClient.post(API_ENDPOINTS.kycLevel2Verification, payload);
  return res.data;
};

const updateProfile = async (payload: UpdateProfilePayload) => {
  const res = await axiosClient.patch(API_ENDPOINTS.updateProfile, payload);
  return res.data;
};

const updatePassword = async (payload: UpdatePasswordPayload) => {
  const res = await axiosClient.patch(API_ENDPOINTS.updatePassword, payload);
  return res.data;
};

const deleteAccount = async () => {
  const res = await axiosClient.delete(API_ENDPOINTS.deleteAccount);
  return res.data;
};

const confirmDeleteAccount = async (payload: ConfirmDeleteAccountPayload) => {
  const res = await axiosClient.delete(API_ENDPOINTS.confirmDeleteAccount, { data: payload });
  return res.data;
};

const updateTwofaType = async (type: TwoFaType): Promise<UpdateTwoFaTypeResponse> => {
  const res = await axiosClient.patch(API_ENDPOINTS.updateTwoFaType(type));
  return res.data;
};

const verifyEmailTwoFa = async (payload: VerifyTwoFaPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.verifyEmailTwoFa, payload);
  return res.data;
};
const enableGoogleTwoFa = async (payload: VerifyTwoFaPayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.enableGoogleTwoFa, payload);
  return res.data;
};

const updatePreferences = async (payload: UpdatePreferencesPayload) => {
  const res = await axiosClient.patch(API_ENDPOINTS.updatePreferences, payload);
  return res.data;
};

const keyLevel3Verification = async (body: KycThreePayload) => {
  const res = await axiosClient.post(API_ENDPOINTS.kycLevel3Verification, body);
  return res.data;
};

const createPin = async (payload: { pin: string }) => {
  const res = await axiosClient.post(API_ENDPOINTS.createPin, payload);
  return res.data;
};

const changePin = async (payload: ChangePinValues) => {
  const res = await axiosClient.patch(API_ENDPOINTS.createPin, payload);
  return res.data;
};

const useGetBanksQuery = () =>
  useQuery({
    queryFn: getBanks,
    queryKey: [QUERY_KEYS.getBanks],
  });

const useGetUserBanksQuery = () =>
  useQuery({
    queryFn: getUserBanks,
    queryKey: [QUERY_KEYS.getUserBanks],
  });

const useGetUserBankQuery = (id: string) =>
  useQuery({
    queryFn: () => getUserBank(id),
    queryKey: [QUERY_KEYS.getUserBanks, id],
  });

const useValidateAccountNumberMutation = () =>
  useMutation({
    mutationFn: validateAccountNumber,
  });

const useAddBankAccountMutation = () =>
  useMutation({
    mutationFn: addBankAccount,
  });
const useDeleteBankAccountMutation = () =>
  useMutation({
    mutationFn: deleteBankAccount,
  });

const useAddBusinessBankAccountMutation = () =>
  useMutation({
    mutationFn: addBusinessBankAccount,
  });

const useSelectPreferredAccountMutation = () =>
  useMutation({
    mutationFn: selectPreferredAccount,
  });

const useBvnVerificationMutation = () =>
  useMutation({
    mutationFn: bvnVerification,
  });

const useUpdateProfileMutation = () =>
  useMutation({
    mutationFn: updateProfile,
  });

const useUpdatePasswordMutation = () =>
  useMutation({
    mutationFn: updatePassword,
  });

const useDeleteAccountMutation = () =>
  useMutation({
    mutationFn: deleteAccount,
  });

const useConfirmDeleteAccountMutation = () =>
  useMutation({
    mutationFn: confirmDeleteAccount,
  });

const useUpdateTwoFaMutation = () => useMutation({ mutationFn: updateTwofaType });

const useVerifyEmailTwoFaMutation = () =>
  useMutation({
    mutationFn: verifyEmailTwoFa,
  });

const useEnableGoogleTwoFaMutation = () =>
  useMutation({
    mutationFn: enableGoogleTwoFa,
  });

const useUpdatePreferences = () => useMutation({ mutationFn: updatePreferences });

const useKycLevelThreeMutation = () => useMutation({ mutationFn: keyLevel3Verification });

const useCreatePinMutation = () => useMutation({ mutationFn: createPin });

const useChangePinMutation = () => useMutation({ mutationFn: changePin });

export {
  useUpdateProfileMutation,
  useUpdatePasswordMutation,
  useBvnVerificationMutation,
  useDeleteAccountMutation,
  useConfirmDeleteAccountMutation,
  useGetBanksQuery,
  useGetUserBankQuery,
  useValidateAccountNumberMutation,
  useGetUserBanksQuery,
  useAddBankAccountMutation,
  useDeleteBankAccountMutation,
  useAddBusinessBankAccountMutation,
  useSelectPreferredAccountMutation,
  useUpdateTwoFaMutation,
  useVerifyEmailTwoFaMutation,
  useEnableGoogleTwoFaMutation,
  useUpdatePreferences,
  useKycLevelThreeMutation,
  useCreatePinMutation,
  useChangePinMutation,
};
