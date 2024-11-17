import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiExtendAccountSMS {
  accountId: number;
  balance: number;
  charge: boolean;
  note: string;
}

const key = '/api/v1/admin/extendSms';

export const useExtendAccountSMS = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiExtendAccountSMS>) => {
    try {
      const res = await request('POST', _key + '/' + arg.accountId, {
        payload: { balance: arg.balance, charge: arg.charge, note: arg.note, },
      });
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
