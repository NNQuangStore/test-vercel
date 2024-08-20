import { formatMoney } from "@/utils/format";
import React from "react";
import { IReportCouponDetailResData } from "../../services/getReportCoupon";
import MetricSection from "./metric-section";
import { ICouponDetailResData } from "../../services/getCouponDetail";

interface CouponSummary {
  detail?: ICouponDetailResData | null;
  data?: IReportCouponDetailResData | null;
}

const CouponSummary: React.FC<CouponSummary> = ({ detail, data }) => {
  return (
    <div className="flex items-center justify-between bg-primary-5 text-white px-4 rounded-md flex-wrap">
      <div className="py-4 pr-4">
        <h2 className="text-2xl font-semibold">{detail?.couponName || '--'}</h2>
        <p className="text-sm text-text-2">Type: {detail?.sourceType || '--'}</p>
      </div>
      <div className="flex space-x-6 py-4">
        <MetricSection title="Tickets" value={formatMoney(data?.totalTickets)} percentage={0} />
        <div className="w-px bg-gray-300" />
        <MetricSection
          title="Amount Spend"
          value={formatMoney(data?.totalAmount)}
          percentage={0}
        />
        <div className="w-px bg-gray-300" />
        <MetricSection title="Profit" value={formatMoney(data?.totalProfit)} percentage={0} />
        <div className="w-px bg-gray-300" />
        <MetricSection title="Discount" value={formatMoney(data?.totalDiscount)} percentage={0} />
      </div>
    </div>
  );
};

export default CouponSummary;
