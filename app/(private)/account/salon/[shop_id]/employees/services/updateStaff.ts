import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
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
const key = '/api/v1/staff/update';
export const useUpdateStaff = (shopId: string) => {
  const swrData = useSWRMutation(key + '' + shopId, async (_key, { arg }: IArgumentType<IApiUpdateStaffBodyData>) => {
    try {
      const res = await request('PUT', key, {
        type: 'FEEDBACK/STAFF/ON_UPDATE_STAFF',
        payload: arg,
      }, shopId);
      if (res.ok) {
        mutate(`/api/v1/staff/list${shopId}page=1&pageSize=200`);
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
