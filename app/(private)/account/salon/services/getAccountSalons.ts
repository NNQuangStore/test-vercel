import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";

export interface IAccountSalonItem {
  id: number;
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
  urlImageReviews: string;
  linkShareFormCovid19: string;
  isLinkBooking: number;
  isRandomTicketNumber: number;
  tipAdjustV2: boolean;
}

const key = '/api/v1/shop/list';
export const useGetAccountSalons = (accountId: string | number | null): SWRResponse<IAccountSalonItem[], any, any> => {
  const swrData = useSWR(accountId ? (key + '/' + accountId) : null, async (url) => {
    try {
      const res = await fetch(url, { method: 'GET' });
      if (res.ok) {
        const response: IAccountSalonItem[] = await res.json();
        if (response) {
          return response;
        }
        return [];
      }
      return [];
    } catch (error) {
      return [];
    }
  }, { revalidateOnFocus: false });
  return swrData;
};
