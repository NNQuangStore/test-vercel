import { IArgumentType, request } from "@/request";
import { FormInstance } from "antd";
import useSWRMutation from "swr/mutation";

export interface IStaffScheduleDetailResData {
  id: number;
  createDate: number;
  objectId: number;
  objectType: number;
  shopId: number;
  monday: number;
  tuesday: number;
  wednesday: number;
  friday: number;
  saturday: number;
  sunday: number;
  thursday: number;
  monStartTime: string;
  monEndTime: string;
  tueStartTime: string;
  tueEndTime: string;
  wedStartTime: string;
  wedEndTime: string;
  thuStartTime: string;
  thuEndTime: string;
  friStartTime: string;
  friEndTime: string;
  satStartTime: string;
  satEndTime: string;
  sunStartTime: string;
  sunEndTime: string;
}

const key = '/api/v1/staff/schedulerBooking';
export const useTriggerScheduleStaff = (shopId: string, formConfigs?: {
  form: FormInstance;
  mappingFieldsValue: (data: IStaffScheduleDetailResData) => any,
}) => {
  const swrData = useSWRMutation(key + '' + shopId, async (_key, { arg }: IArgumentType<string | number>) => {
    try {
      const res = await request('GET', key + '?staffId=' + arg?.toString(), null, shopId);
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
