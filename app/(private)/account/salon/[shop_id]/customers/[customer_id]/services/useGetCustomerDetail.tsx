import { request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";

export interface ICustomerDetailResData {
  id: number;
  shopId?: number;
  accountId: number;
  uuid: string;
  address: string;
  city: string;
  createDate: number;
  email: string;
  phone: string;
  companyName: string;
  state: string;
  status: number;
  zip: string;
  countryId: number;
  timeZone: string;
  createByAccountId: number;
  apiKey: string;
  isLinkBooking: number;
  isRandomTicketNumber: number;
  tipAdjustV2: boolean;
}

const key = "/api/v1/shop/detail";
export const useGetCustomerDetail = (
  shopId: string,
  form?: FormInstance<any>
): SWRResponse<ICustomerDetailResData | null, any, any> => {
  const swrData = useSWR(
    shopId ? key + "/" + shopId : null,
    async (url) => {
      try {
        const res = await request("GET", url, null, shopId);
        if (res.ok) {
          const response: ICustomerDetailResData = await res.json();
          if (response) {
            const {
              companyName,
              email,
              phone,
              address,
              city,
              state,
              zip,
              timeZone,
            } = response;
            form?.setFieldsValue({
              companyName,
              email,
              phone,
              address,
              city,
              state,
              zipCode: zip,
              timeZone,
            });
          }
          return response;
        }
        return null;
      } catch (error) {
        return null;
      }
    },
    { revalidateOnFocus: false }
  );
  return swrData;
};
