import { paramsPasser, request } from "@/request";
import useSWR, { SWRResponse } from "swr";

const key = "/api/v1/staff/list";
export type IApiGetListStaffParams = {
  page?: number;
  pageSize?: number;
  keyword?: string | null;
  phone?: string | null;
  status?: string | null;
};

export interface IStaffItem {
  id: number | string;
  firstName: string;
  lastName: string;
  positionName: string;
  totalReview: number;
  totalStar: number;
  staffUuid: string;
  phone: string;
  email: string;
  type: number;
  value: number;
  turn: number;
  isLockedin: boolean;
  pin: number;
  timeUpdateTurn: number;
  sortTurn: number;
  isBusy: boolean;
  saleToday: number;
  totalTip: number;
  totalAppointment: number;
  totalBonus: number;
  totalPartial: number;
  indexClockInStaff: number;
  clockInTimeCheck: number;
  totalTicket: number;
  strClockInTime: string;
  strLstTimeService: string;
  ticketNumbers: any[];
  dob: string;
  createDate: string;
  salary: string;
  urlImage: string;
}

export const useGetInfoListStaffs = (
  shopId: string,
  params: IApiGetListStaffParams,
): SWRResponse<IStaffItem[], any, any> => {
  const queryKey = shopId ? `${key}/${shopId}?${paramsPasser(params)}` : null;
  return useSWR(queryKey, async () => {
    try {
      const res = await request("GET", `${key}?${paramsPasser(params)}`, null, shopId);
      if (res.ok) {
        const response: IStaffItem[] = await res.json();
        if (response) {
          return response;
        }
        return [];
      }
      return [];
    } catch (error) {
      return [];
    }
  });
};
