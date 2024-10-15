import IcCashCircle from "@/assets/icons/icCashCircle";
import IcCreditCardCircle from "@/assets/icons/icCreditCardCircle";
import IcGiftCircle from "@/assets/icons/icGiftCircle";
import IcLoyaltyRedeem from "@/assets/icons/icLoyaltyRedeem";
import React, { ReactNode } from "react";
import ProgressCard from "./components/progresscards";
import { IDashboardSummaryResData } from "../services/getDashboardSummary";
import { formatMoney } from "@/utils/format";
interface IncomeSource {
  icon: ReactNode;
  title: string;
  value: string;
  percent: number;
}

interface IncomeSourceProps {
  data?: IDashboardSummaryResData;
}

const IncomeSources: React.FC<IncomeSourceProps> = ({ data }) => {
  return (
    <div className="flex max-lg:flex-1 flex-col bg-white rounded-sm p-8 min-w-[500px] lg:max-w-p[500px] lg:mr-2 m-2">
      <h2 className="text-xl font-semibold mb-4">Income Sources</h2>
      <div className="space-y-4">
        <ProgressCard
          icon={<IcCreditCardCircle className="w-20 h-20" />}
          title="Credit Card"
          percent={0}
          value={formatMoney(data?.totalCreditCards)}
        />
        <ProgressCard
          icon={<IcCashCircle />}
          title="Cash"
          percent={0}
          value={formatMoney(data?.totalCash)}
        />
        <ProgressCard
          icon={<IcGiftCircle className="w-20 h-20" />}
          title="Gift Card"
          percent={0}
          value={formatMoney(data?.totalGiftCard)}
        />
        <ProgressCard
          icon={<IcLoyaltyRedeem className="w-20 h-20" />}
          title="Loyalty Redeem"
          percent={0}
          value={formatMoney(data?.totalLoyaltyRedeem)}
        />
      </div>
    </div>
  );
};

export default IncomeSources;
