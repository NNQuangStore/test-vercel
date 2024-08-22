import { request } from "@/request";
import { FormInstance } from "antd";
import dayjs from 'dayjs';
import useSWR, { SWRResponse } from "swr";
import { IUIMarketingHolidayItem } from "../ui/HolidayTab/HolidayItem";

export interface IAutoHolidayConfigItem {
  id: number;
  shopId: number;
  name: string;
  content: string;
  holidayCate: string;
  active: boolean;
  startDate: number;
  endDate: number;
  sendTime: number;
  sentCoupon: boolean;
  couponId?: number;
}
const key = '/api/v1/marketing/auto-holidays';

export const mappingFormData = (response: IAutoHolidayConfigItem[]) => response.map(o => {
  return ({
    active: o.active,
    content: o.content,
    couponId: o.couponId,
    id: o.id,
    sendTime: dayjs(o.sendTime),
    startTime: dayjs(o.startDate),
    name: o.name,
    sendCoupon: !!o.couponId,
  } as IUIMarketingHolidayItem)
});

export const useGetAllAutoHoliday = (shopId: string, form?: FormInstance<any>): SWRResponse<IAutoHolidayConfigItem[], any, any> => {
  return useSWR(shopId ? (key + shopId) : null, async () => {
    try {
      const res = await request('GET', key, null, shopId);
      if (res.ok) {
        const response: IAutoHolidayConfigItem[] = await res.json();
        if (response) {
          form?.setFieldValue('holidays', mappingFormData(response));
          return response;
        };
      }
      return [];
    } catch (error) {
      return [];
    }
  }, { revalidateOnFocus: false });
};
