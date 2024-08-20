import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiCreateSalonAccountBodyData {
  accountId: string;
  address: string;
  city: string;
  companyName: string;
  email: string;
  phone: string;
  state: string;
  timeZone: string;
  zipCode: string;
}


const key = '/api/v1/shop/addByAccountId';
export const useCreateSalonAccount = (accountId?: string) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiCreateSalonAccountBodyData>) => {
    try {
      const res = await request('POST', _key, {
        type: 'ICHECKINS/ACCOUNT_SUMMARY/CREATE_OWNER_ACCOUNT_SUMMARY',
        payload: arg,
      });
      if (res.ok) {
        if (accountId)
          mutate('/api/v1/shop/list/' + accountId);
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
