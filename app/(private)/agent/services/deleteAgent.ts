import { IArgumentType, paramsPasser, request } from "@/request";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";
import { IApiGetAllAgentParams } from "./getAllAgent";

const key = '/api/v1/agent/delete'
export const useDeleteAgent = (params?: IApiGetAllAgentParams) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<number | string>) => {
    try {
      const res = await request('DELETE', _key + '/' + arg);
      if (res.ok) {
        if (params)
          mutate('/api/v1/agent/getAll' + '?' + paramsPasser(params));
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
