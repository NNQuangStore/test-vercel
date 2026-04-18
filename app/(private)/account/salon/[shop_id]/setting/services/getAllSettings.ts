import { paramsPasser, request } from "@/request";
import useSWR, { SWRResponse } from "swr";

const key = "/api/v1/shop/all-setting";

export interface IPortalSetting {
  verifyPinChangeAppointment: boolean;
  verifyPhoneBooking: boolean;
  displayVerifyPassClockIn: boolean;
  enableTicketStaffFiltering: boolean;
  turnOffBasicSocket: boolean;
  enableGiftV2: boolean;
  localPayment: boolean;
  disableAutoOpenCameraScanner: boolean;
  showOfferCashPayment: boolean;
  appV2: boolean;
}

export const useGetAllSettings = (
  shopId: string,
): SWRResponse<IPortalSetting | null, any, any> => {
  return useSWR(key, async () => {
    try {
      const res = await request(
        "GET",
        key,
        null,
        shopId
      );
      if (res.ok) {
        const response: IPortalSetting = await res.json();
        if (response) {
          return response;
        }
        return null;
      }
      return null;
    } catch (error) {
      return null;
    }
  });
};
