import { IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

const key = '/api/v1/gallery/approved'
export const usePublishGallery = (shopId?: string) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<number[]>) => {
    try {
      const res = await request('POST', _key, arg, shopId);
      if (res.ok) {
        return await res.json();
      }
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
