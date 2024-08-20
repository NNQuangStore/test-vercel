import { request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";
import { COUPON_DISCOUNT_TYPE } from "./getListCouponByShop";
import dayjs from 'dayjs';

export interface ICouponDetailResData {
  id: number;
  shopId: number;
  shopName: string;
  categoryName: string;
  categoryType: number;
  couponName: string;
  description: string;
  discountType: number;
  discountValue: number;
  status: string;
  activePrint: boolean;
  imageUrl: string;
  couponCode: string;
  quantity: number;
  totalPrint: number;
  totalUsed: number;
  startDate: number;
  endDate: number;
  createDate: number;
  amountDiscount: number;
  sourceType: string;
}


const key = '/api/v1/manage-coupon/detail';
export const useGetCouponDetail = (couponId: string, form?: FormInstance<any>): SWRResponse<ICouponDetailResData | null, any, any> => {
  const swrData = useSWR(couponId ? key + '/' + couponId : null, async (url) => {
    try {
      const res = await request('GET', url, null);
      if (res.ok) {
        const response: ICouponDetailResData = await res.json();
        if (response) {
          const { couponCode, id, shopId } = response;
          form?.setFieldsValue({
            couponId: id,
            couponCode,
            shopId,
            imageOption: response.imageUrl ? 'upload' : 'default',
            sourceType: response.sourceType,
            activePrint: response.activePrint,
            title: response.categoryName,
            subTitle: response.couponName,
            quantity: response.quantity,
            discountValue: response.discountValue,
            promotion: response.discountValue,
            discountType: response.discountType === COUPON_DISCOUNT_TYPE.PERCENT ? 'PERCENT' : 'DOLLAR',
            startDate: response.startDate ? dayjs(response.startDate) : null,
            endDate: response.endDate ? dayjs(response.endDate) : null,
            description: response.description,
            image: response.imageUrl,
          });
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
