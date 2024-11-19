"use client";
import { PageHeader } from "@/components/Header/page-header";
import { formatMoney, formatPhoneNumber } from "@/utils/format";
import uuid from "@/utils/uuid";
import { Spin } from "antd";
import { useMemo } from "react";
import { useGetCouponDetail } from "../services/getCouponDetail";
import { useGetReportCouponDetail } from "../services/getReportCoupon";
import CouponSummary from "./ui/coupon-summary";
import CouponSummaryChart, {
  mockupDataCouponSummaryChart,
} from "./ui/coupon-summary-chart";
import TableCouponTracking, { ICouponTrackingDataItem } from "./ui/table-coupon-tracking";
import { useParams, useRouter } from "next/navigation";

export default function Page() {
  const params = useParams<{ shop_id: string; coupon_id: string }>();
  const router = useRouter();
  const onBack = () => router.push(`/account/salon/${params.shop_id}/coupons`);
  const detail = useGetCouponDetail(params.coupon_id);
  const report = useGetReportCouponDetail(params.coupon_id);
  const trackingCoupons = useMemo(() => report.data?.tracking.map(o => ({
    customerName: o.customerName,
    customerPhone: formatPhoneNumber(o.customerPhone),
    usedDate: o.usedDate,
    key: uuid(),
    discount: formatMoney(o.discount),
    status: o.status,
    ticket: `#${o.ticketNumber}`,
    ticketAmount: formatMoney(o.amount),
  } as ICouponTrackingDataItem)) || [], [report.data]);


  return (
    <Spin spinning={detail.isLoading}>
      <PageHeader
        title={(detail.data?.shopName || '') + ' Salon'}
        subtitle="Coupon Report"
        className="ml-2"
        onBack={onBack}
      />
      <div className="flex flex-col p-4">
        <div className="mb-4">
          <CouponSummary detail={detail.data} data={report.data} />
          <CouponSummaryChart data={mockupDataCouponSummaryChart} />
        </div>
        <TableCouponTracking
          data={trackingCoupons}
        />
      </div>
    </Spin>
  );
}
