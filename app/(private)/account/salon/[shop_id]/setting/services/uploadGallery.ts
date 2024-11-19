import { API_URL, IArgumentType, request } from "@/request";
import useSWRMutation from "swr/mutation";

const key = '/api/v1/gallery/upload'
export const useUploadGallery = (shopId?: string) => {
  const swrData = useSWRMutation(key, async (_key, { arg }: IArgumentType<{ staffId: number, formData: FormData }>) => {
    try {
      const res = await fetch(API_URL + _key + '/' + arg.staffId, {
        method: 'POST',
        body: arg.formData,
        headers: { 'x-api-key': shopId || '', },
      })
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
