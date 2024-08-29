import { request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";
import dayjs from 'dayjs';
import { TYPE_HANDLER_CUSTOMER } from "../create/ui/campaign-customer-table-toolbar";
import { setPageLoading } from "@/components/PageLoading";
export interface ICampaignDetailResData {
  id: number;
  title: string;
  message: string;
  couponId: number;
  promotion: string;
  totalCustomer: number;
  totalSms: number;
  createdDate: string;
  sendTime: string;
  customers: ICampaignDetailCustomerItem[];
  sendAllCustomer: boolean;
}

export interface ICampaignDetailCustomerItem {
  phone: string;
  name: string;
  email: string;
}
export const mappingFormValue = (data: ICampaignDetailResData) => ({
  title: data.title,
  message: data.message,
  sendTime: dayjs(data.sendTime, 'MM-DD-YYYY'),
  customers: data.customers,
  sendCoupon: !!data.couponId,
  couponId: data.couponId,
  typeGroup: TYPE_HANDLER_CUSTOMER.CUSTOM,
});

const key = '/api/v1/campaign/detail';
export const useGetDetailCampaign = (shopId: string, campaignId: string, form?: FormInstance<any>): SWRResponse<ICampaignDetailResData | null, any, any> => {
  return useSWR(shopId ? key + shopId + campaignId : null, async (_key) => {
    setPageLoading(true);
    try {
      const res = await request('GET', key + '/' + campaignId, null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (form) {
          const data = response as ICampaignDetailResData;
          form.setFieldsValue(mappingFormValue(data));
        }
        return response;
      }
      return null;
    } catch (error) {
      return error;
    } finally {
      setPageLoading(false);
    }
  }, { revalidateOnFocus: false });
};
