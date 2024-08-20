import { IArgumentType, paramsPasser, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { IApiGetAllAccountParams } from "./getAllAccount";
import { mutate } from "swr";

const key = '/api/v1/admin/delete'
export const useDeleteAccount = (params?: IApiGetAllAccountParams) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<number | string>) => {
    try {
      const res = await request('DELETE', _key + '/' + arg);
      if (res.ok) {
        if (params)
          mutate('/api/v1/admin/getAllAccount' + '?' + paramsPasser(params));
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
