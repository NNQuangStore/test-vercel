import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

export interface IApiUpdateStaffBodyData {
  id: number;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  gender: number;
  receiveSms: boolean;
  positionName: string;
}

export interface IApiUpdateScheduleBookingBodyData {
  id: string;
  shopId: number;
  objectId: number;
  objectType: number;
  monday?: string;
  tuesday?: number;
  wednesday?: number;
  friday?: number;
  saturday?: number;
  sunday?: number;
  thursday?: number;
  monStartTime?: string;
  monEndTime?: string;
  tueStartTime?: string;
  tueEndTime?: string;
  wedStartTime?: string;
  wedEndTime?: string;
  thuStartTime?: string;
  thuEndTime?: string;
  friStartTime?: string;
  friEndTime?: string;
  satStartTime?: string;
  satEndTime?: string;
  sunStartTime?: string;
  sunEndTime?: string;
}

const key = '/api/v1/staff/updateSchedulerBooking';
export const useUpdateScheduleStaff = (shopId: string) => {
  const swrData = useSWRMutation(key + '' + shopId, async (_key, { arg }: IArgumentType<IApiUpdateScheduleBookingBodyData>) => {
    try {
      const res = await request('PUT', key, {
        type: 'FEEDBACK/STAFF/ON_UPDATE_SCHEDULE_STAFF',
        payload: arg,
      }, shopId);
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
