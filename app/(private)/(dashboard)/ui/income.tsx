import IcCashCircle from "@/assets/icons/icCashCircle";
import IcCreditCardCircle from "@/assets/icons/icCreditCardCircle";
import IcGiftCircle from "@/assets/icons/icGiftCircle";
import IcLoyaltyRedeem from "@/assets/icons/icLoyaltyRedeem";
import React, { ReactNode } from "react";
import ProgressCard from "./components/progresscards";
interface IncomeSource {
  icon: ReactNode;
  title: string;
  value: string;
  percent: number;
}
export const incomeSourcesData: IncomeSource[] = [
  {
    icon: <IcCreditCardCircle className="w-20 h-20" />,
    title: "Credit Card",
    value: "$165,975.35",
    percent: 65,
  },
  {
    icon: <IcCashCircle />,
    title: "Cash",
    value: "$56,767.99",
    percent: 65,
  },
  {
    icon: <IcGiftCircle className="w-20 h-20" />,
    title: "Gift Card",
    value: "$0.00",
    percent: 0,
  },
  {
    icon: <IcLoyaltyRedeem className="w-20 h-20" />,
    title: "Loyalty Redeem",
    value: "$37,021.90",
    percent: 65,
  },
];

interface IncomeSourceProps {
  data: IncomeSource[];
}

const IncomeSources: React.FC<IncomeSourceProps> = ({ data }) => {
  return (
    <div className="flex max-lg:flex-1 flex-col bg-white rounded-sm p-8 min-w-[500px] lg:max-w-p[500px] lg:mr-2 m-2">
      <h2 className="text-xl font-semibold mb-4">Income Sources</h2>
      <div className="space-y-4">
        {data.map((source) => (
          <ProgressCard
            key={source.title}
            icon={source.icon}
            title={source.title}
            value={source.value}
            percent={source.percent}
          />
        ))}
      </div>
    </div>
  );
};

export default IncomeSources;
