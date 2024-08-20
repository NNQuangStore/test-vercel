import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateCustomerDetail {
  accountId: number;
  shopId: number;
  address: string;
  city: string;
  email: string;
  phone: string;
  state: string;
  timeZone: string;
  zip: string;
  companyName: string;
}

const key = "/api/v1/shop/update";
export const useUpdateCustomerAccount = (accountId?: string) => {
  const swrData = useSWRMutation(
    key,
    async (_key, { arg }: IArgumentType<IApiUpdateCustomerDetail>) => {
      try {
        //   const res = await request('PUT', _key, {
        //     type: 'ICHECKINS/ACCOUNT_SUMMARY/UPDATE_OWNER_ACCOUNT_SUMMARY',
        //     payload: arg,
        //   });
        //   if (res.ok) {
        //     if (accountId)
        //       mutate('/api/v1/shop/list/' + accountId);
        //     return await res.json();
        //   }
        return null;
      } catch (error) {
        return error;
      }
    }
  );

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
