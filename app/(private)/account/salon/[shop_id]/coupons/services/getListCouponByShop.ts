import { paramsPasser, request } from "@/request";
import useSWR, { SWRResponse } from "swr";

export enum COUPON_STATUS {
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  EXPIRED = 'EXPIRED',
}

export enum COUPON_DISCOUNT_TYPE {
  DOLLAR = 1,
  PERCENT = 0,
}

export type IApiGetListCouponsParams = {
  page?: number;
  pageSize?: number;
  discountType?: COUPON_DISCOUNT_TYPE,
  status?: COUPON_STATUS
  couponName?: string;
  shopId?: number;
};

export interface IApiListCouponResData {
  total: number;
  coupons: ICouponItem[];
  totalPage: number;
}

export interface ICouponItem {
  id: number;
  shopId: number;
  shopName: string;
  categoryName: string;
  categoryType: number;
  couponName: string;
  subTitle: string;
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


const key = '/api/v1/manage-coupon/list';
export const useGetListCouponByShop = (shopId: number | null | undefined, params: IApiGetListCouponsParams): SWRResponse<IApiListCouponResData> => {
  const swrData = useSWR(shopId ? (key + '?' + paramsPasser({ ...params, shopId })) : null, async (url) => {
    try {
      const res = await request('GET', url);
      if (res.ok) {
        return res.json();
      }
      return null;
    } catch (error) {
      return null;
    }
  }, { revalidateOnFocus: false });
  return swrData;
}