import { IArgumentType, paramsPasser, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";
import { IAccountDetailResData } from "./getAccountDetail";
import { IApiGetAllAccountParams } from "./getAllAccount";

const key = '/api/v1/admin/update';
export const useUpdateAccount = (params?: IApiGetAllAccountParams) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IAccountDetailResData>) => {
    try {
      const res = await request('PUT', _key + '/' + arg.id, {
        payload: arg,
      });
      if (res.ok) {
        mutate('/api/v1/admin/detail/' + arg.id, undefined, { revalidate: false });
        if (params)
          mutate('/api/v1/admin/getAllAccount' + '?' + paramsPasser(params));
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
