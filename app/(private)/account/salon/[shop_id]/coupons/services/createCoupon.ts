import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiCreateCouponBodyData {
  title: string;
  subTitle: string;
  activePrint: boolean;
  couponCode: string;
  description: string;
  discountType: number;
  discountValue: number;
  shopId: number;
  startDate: string;
  endDate: string;
  quantity: number;
  image: string;
  sourceType?: string;
}
//  input create    output get
// categoryName => categoryName, couponName
// couponName => subTitle
// couponCode => couponCode
// description => description
// activePrint => activePrint
// discountType => discountType
// discountValue => discountValue
// shopId => shopId
// startDate => startDate
// endDate => endDate
// quantity => quantity
// image => image


const key = '/api/v1/manage-coupon/create';
export const useCreateCoupon = (shopId: string) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiCreateCouponBodyData>) => {
    const body = {
      categoryName: arg.title,
      couponName: arg.subTitle,
      couponCode: arg.couponCode,
      description: arg.description,
      activePrint: arg.activePrint,
      discountType: arg.discountType,
      discountValue: arg.discountValue,
      shopId: arg.shopId,
      startDate: arg.startDate,
      endDate: arg.endDate,
      quantity: arg.quantity,
      image: arg.image,
      sourceType: arg.sourceType,
    }
    try {
      const res = await request('POST', _key, body);
      if (res.ok) {
        mutate('/api/v1/manage-coupon/list?page=1&pageSize=10&shopId=' + shopId);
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
