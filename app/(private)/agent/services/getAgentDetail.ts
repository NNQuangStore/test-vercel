import { request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";
import { IAgentListItemData } from "./getAllAgent";

export type IAgentDetailResData = IAgentListItemData;


const key = '/api/v1/agent/detail';
export const useGetAgentDetail = (id: string | number | null, form?: FormInstance<any>): SWRResponse<IAgentDetailResData | null, any, any> => {
  const swrData = useSWR(id ? (key + '/' + id) : null, async (url) => {
    try {
      const res = await request('GET', url);
      if (res.ok) {
        const response: IAgentDetailResData = await res.json();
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
