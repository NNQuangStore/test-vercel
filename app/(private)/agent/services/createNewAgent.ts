import { IArgumentType, request } from "@/request";
import { message } from "antd";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiCreateAgentBodyData {
  address: string;
  city: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  phone: string;
  state: string;
  zipCode: string;
}

const key = '/api/v1/agent/create';
export const useCreateAccountAgent = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiCreateAgentBodyData>) => {
    try {
      const res = await request('POST', _key, {
        payload: arg,
      });
      const resJson = await res.json();;
      if (res.ok) {
        mutate('/api/v1/agent/getAll?page=1&pageSize=10');
        return resJson;
      }
      throw resJson;
    } catch (error: any) {
      message.error(error.message || 'Fail!');
      return null;
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
