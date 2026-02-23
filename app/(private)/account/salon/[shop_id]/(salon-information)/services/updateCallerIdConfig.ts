import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateCallerIdConfigBodyData {
  enabled: boolean;
  forwardPhoneNumber: string;
  receivedPhoneNumber: string;
  stationNumber: string;
  shopId?: string;
}

const key = '/api/v1/admin/store/config-caller-id';

export const useUpdateCallerIdConfig = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiUpdateCallerIdConfigBodyData>) => {
    const body = {
      enabled: arg.enabled,
      stationNumber: arg.stationNumber,
      receivedPhoneNumber: arg.receivedPhoneNumber,
      forwardPhoneNumber: arg.forwardPhoneNumber,
      shopId: arg.shopId,
    };
    
    try {
      const res = await request('POST', _key, body, arg.shopId);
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
