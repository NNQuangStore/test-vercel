import { IArgumentType, request } from "@/request";
import { FormInstance } from "antd";
import useSWRMutation from "swr/mutation";

export interface IStaffDetailResData {
  id: number;
  firstName: string;
  staffUuid: string;
  lastName: string;
  positionName: string;
  email: string;
  gender: number;
  phone: string;
  shopId: number;
  status: number;
  isReceiveSms: boolean;
  urlQrCode: string;
  qrCode: string;
  urlQrCodeReview: string;
  turn: number;
  activeBonus: boolean;
  qrCodeReviewBase64: string;
  urlImage?: string;
}


const key = '/api/v1/staff/detail';
export const useTriggerDetailStaff = (shopId: string, formConfigs?: {
  form: FormInstance;
  mappingFieldsValue: (data: IStaffDetailResData) => any,
}) => {
  const swrData = useSWRMutation(key + '' + shopId, async (_key, { arg }: IArgumentType<string | number>) => {
    try {
      const res = await request('GET', key + '/' + arg?.toString(), null, shopId);
      if (res.ok) {
        const response = await res.json();
        if (response && formConfigs) {
          formConfigs.form.setFieldsValue(formConfigs.mappingFieldsValue(response));
        }
        return response;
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
