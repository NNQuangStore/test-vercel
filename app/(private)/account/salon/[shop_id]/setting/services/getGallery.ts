import { IArgumentType, paramsPasser, request } from "@/request";
import { FormInstance } from "antd";
import useSWR, { SWRResponse } from "swr";
import useSWRImmutable from "swr/immutable";
import useSWRMutation from "swr/mutation";

export interface IGalleryItem {
  staffName: string;
  staffId: number;
  avatar: string;
  details: IGalleryFileItem[];
  status: string;
}

export interface IGalleryFileItem {
  galleryId: number;
  urlImage: string;
  createdDate: string;
}

export interface IUIGalleryItem {
  staffName: string;
  staffId: number;
  avatar: string;
  galleryId: number;
  urlImage: string;
  createdDate: string;
  type: 'image' | 'video',
}
const key = '/api/v1/gallery/all';
export function checkURLMedia(url: string) {
  return (url.match(/\.(jpeg|jpg|gif|png)$/) != null) ? 'image' : 'video'
}
export const mappingFormData = (response: IGalleryItem[]) => {
  const data: IUIGalleryItem[] = [];
  response.map(o => o.details.map(file => {
    const result: IUIGalleryItem = {
      staffId: o.staffId,
      avatar: o.avatar,
      staffName: o.staffName,
      createdDate: file.createdDate,
      galleryId: file.galleryId,
      urlImage: file.urlImage,
      type: checkURLMedia(file.urlImage),
    };
    data.push(result);
  }));
  return data;
};

export const useGetSalonGallery = (shopId: string, status: 'APPROVED' | 'PENDING'): SWRResponse<IGalleryItem[], any, any> => {
  return useSWR(shopId ? (key + shopId + status) : null, async () => {
    const url = key + '?' + paramsPasser({ status });
    try {
      const res = await request('GET', url, null, shopId);
      if (res.ok) {
        const response: IGalleryItem[] = await res.json();
        if (response) {
          return response || [];
        };
      }
      return [];
    } catch (error) {
      return [];
    }
  }, { revalidateOnFocus: false });
};

export const useTriggerFetchGallery = (shopId?: string) => {
  const swrData = useSWRMutation(key + shopId, async (_key, { arg }: IArgumentType<'APPROVED' | 'PENDING'>) => {
    const url = key + '?' + paramsPasser({ status: arg });
    try {
      const res = await request('GET', url, null, shopId);
      if (res.ok) {
        const response: IGalleryItem[] = await res.json();
        if (response) {
          return response || [];
        };
      }
      return [];
    } catch (error) {
      return [];
    }
  });

  return {
    call: swrData.trigger,
    pending: swrData.isMutating,
    error: swrData.error,
  };
};
