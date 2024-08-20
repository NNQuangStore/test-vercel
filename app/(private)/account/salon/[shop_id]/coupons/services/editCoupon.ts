import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";
import { IApiGetListCouponsParams } from "./getListCouponByShop";

export interface IApiEditCouponBodyData {
  couponId: string;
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
  image?: string;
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
export const useEditCoupon = () => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IApiEditCouponBodyData>) => {
    const body = {
      couponId: arg.couponId,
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
    }
    try {
      const res = await request('POST', _key, body);
      if (res.ok) {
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
