import { API_URL, IArgumentType, request } from "@/request";
import { mutate } from "swr";
import useSWRMutation from "swr/mutation";
import { IPortalSetting } from "./getAllSettings";



const key = '/api/v1/shop/update-system-config';
export const useUpdateSetting = (shopId?: string) => {
    
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<IPortalSetting>) => {
    try {
      const res = await request('PUT', key, arg, shopId);
      if (res.ok) {
        if (shopId)
          mutate('/api/v1/shop/all-setting');
        return await res.json();
      }
      return null;
    } catch (error) {
      return error;
    } finally {
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
