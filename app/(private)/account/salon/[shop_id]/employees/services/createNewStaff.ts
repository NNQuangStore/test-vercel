import { IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";

export interface IApiCreateStaffBodyData {
  id: null;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  gender: number;
  receiveSms: boolean;
  positionName: string;
  imageBase64: string;
}

const key = '/api/v1/staff/sign_up';
export const useCreateNewStaff = (shopId: string) => {
  const swrData = useSWRMutation(key + '' + shopId, async (_key, { arg }: IArgumentType<IApiCreateStaffBodyData>) => {
    try {
      const res = await request('POST', key, {
        type: 'FEEDBACK/STAFF/ON_CREATE_STAFF',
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
