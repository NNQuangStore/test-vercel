import { IArgumentType, paramsPasser, request } from "@/request";
import { FormInstance } from "antd";
import useSWRMutation from "swr/mutation";

export interface ICallerIdConfigResData {
  enabled: boolean;
  forwardPhoneNumber: string;
  receivedPhoneNumber: string;
  stationNumber: string;
}

const key = '/api/v1/admin/store/config-caller-id';

export const useGetCallerIdConfig = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<{ shopId: string }>) => {
    try {
      const res = await request('GET', _key, null, arg.shopId);
      if (res.ok) {
        const response: ICallerIdConfigResData = await res.json();
        if (response) {
          return response;
        }
      }
      return null;
    } catch (error) {
      return null;
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
    data: swrData.data,
  };
};
