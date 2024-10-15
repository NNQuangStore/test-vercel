import { IArgumentType, paramsPasser, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";
import { IAgentDetailResData } from "./getAgentDetail";
import { IApiGetAllAgentParams } from "./getAllAgent";

const key = '/api/v1/agent/update';
export const useUpdateAgent = (params?: IApiGetAllAgentParams) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IAgentDetailResData>) => {
    try {
      const res = await request('PUT', _key, {
        payload: arg,
      });
      if (res.ok) {
        mutate('/api/v1/agent/detail/' + arg.id, undefined, { revalidate: false });
        if (params)
          mutate('/api/v1/agent/getAll' + '?' + paramsPasser(params));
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
