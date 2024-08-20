import { request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";
import { IAccountListItemData } from "./getAllAccount";

export type IAccountDetailResData = IAccountListItemData;


const key = '/api/v1/admin/detail';
export const useGetAccountDetail = (accountId: string | number | null, form?: FormInstance<any>): SWRResponse<IAccountDetailResData | null, any, any> => {
  const swrData = useSWR(accountId ? (key + '/' + accountId) : null, async (url) => {
    try {
      const res = await request('GET', url);
      if (res.ok) {
        const response: IAccountDetailResData = await res.json();
        if (response) {
          const { firstName, lastName, email, phone, address, city, state, zipCode, } = response;
          form?.setFieldsValue({ firstName, lastName, email, phone, address, city, state, zipCode });
        }
        return response;
      }
      return null;
    } catch (error) {
      return null;
    }
  }, { revalidateOnFocus: false });
  return swrData;
};
