import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiCreateAccountBodyData {
  address: string;
  city: string;
  email: string;
  firstName: string;
  isLinkBooking: number;
  companyName:string;
  lastName: string;
  password: string;
  phone: string;
  state: string;
  timeZone: string;
  zipCode: string;
}

const key = '/api/v1/admin/createAccountBusiness';
export const useCreateNewAccount = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiCreateAccountBodyData>) => {
    try {
      const res = await request('POST', _key, {
        type: 'ICHECKINS/ACCOUNT_SUMMARY/CREATE_ACCOUNT_SUMMARY',
        payload: arg,
      });
      if (res.ok) {
        mutate('/api/v1/admin/getAllAccount?page=1&pageSize=10');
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
