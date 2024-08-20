import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

const key = '/api/v1/admin/resetPassword';
export const useResetPasswordAccount = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<number>) => {
    try {
      const res = await request('PUT', _key + '/' + arg, {});
      if (res.ok) {
        return await res.json();
      }
      return null;
    } catch (error) {
      return error;
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
