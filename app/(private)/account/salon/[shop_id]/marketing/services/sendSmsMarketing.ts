import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiSendSmsMarketingBodyData {
  content: string;
  lastDayVisit: number;
  phones: string[];
  size: number;
  type: string;
}

const key = '/api/v1/marketing/sendSms';
export const useSendSmsMarketing = (shopId: string) => {
  const swrData = useSWRMutation(shopId ? key + shopId : null, async (_key, { arg }: IArgumentType<IApiSendSmsMarketingBodyData>) => {
    try {
      const res = await request('POST', _key, arg, shopId);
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
