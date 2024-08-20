import { IArgumentType, paramsPasser, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";

const key = '/api/v1/shop/delete'
export const useDeleteSalon = (accountId?: string) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<string>) => {
    try {
      const res = await request('GET', _key + '/' + arg);
      if (res.ok) {
        if (accountId)
          mutate('/api/v1/shop/list/' + accountId);
        return await res.json();
      }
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
