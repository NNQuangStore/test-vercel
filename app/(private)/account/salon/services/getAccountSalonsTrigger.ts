import { IArgumentType, request } from "@/request";
import useSWRMutation, { TriggerWithArgs } from "swr/mutation";
import { IAccountSalonItem } from "./getAccountSalons";

const key = '/api/v1/shop/list';
export const useGetAccountSalonsByAccountId = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<string>) => {
    try {
      const res = await request('GET', _key + '/' + arg);
      if (res.ok) {
        const response: IAccountSalonItem[] = await res.json();
        if (response) {
          return response;
        }
        return [];
      }
    } catch (error) {
      return error;
    }
  });
  return {
    call: swrData.trigger as TriggerWithArgs<IAccountSalonItem[], any, "/api/v1/shop/list", string>,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
