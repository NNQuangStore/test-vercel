import React, { useContext } from "react";
import { ISalonDetailResData } from "./getSalonDetailApiKey";
import { useParams } from "next/navigation";
import useSWR, { SWRResponse } from "swr";
import { request } from "@/request";
import { setPageLoading } from "@/components/PageLoading";
// @ts-ignore
const SalonDetailContext = React.createContext<SWRResponse<ISalonDetailResData | null, any, { revalidateOnFocus: false; }>>({ data: null, error: '', isLoading: false, mutate: () => null, isValidating: false });

export const useSalonContext = () => useContext(SalonDetailContext);

const key = '/api/v1/shop/detail';
const SalonContextProvider = ({ children }: { children: React.ReactNode }) => {
  const { shop_id = "" } = useParams<{ shop_id: string }>();
  const swr = useSWR('context_' + (shop_id ? key + '/' + shop_id : null), async (url) => {
    setPageLoading(true);
    try {
      const res = await request('GET', key, null, shop_id);
      if (res.ok) {
        const response: ISalonDetailResData = await res.json();
        return response;
      }
      return null;
    } catch (error) {
      return null;
    } finally {
      setPageLoading(false);
    }
  }, { revalidateOnFocus: false });

  return (
    <SalonDetailContext.Provider value={swr}>
      {children}
    </SalonDetailContext.Provider>
  )
};

export default SalonContextProvider;
