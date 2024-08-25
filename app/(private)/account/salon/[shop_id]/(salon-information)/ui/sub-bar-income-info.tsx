import IcCardFee from "@/assets/icons/icCardFee";
import IcCash from "@/assets/icons/icCash";
import IcCashCircle from "@/assets/icons/icCashCircle";
import IcCreditCard from "@/assets/icons/icCreditCard";
import IcGiftCard from "@/assets/icons/icGiftCard";
import IcGiftCircle from "@/assets/icons/icGiftCircle";
import IcLoyalty from "@/assets/icons/icLoyalty";
import IcMoney from "@/assets/icons/icMoney";
import IcTotalIncome from "@/assets/icons/icTotalIncome";
import { formatMoney } from "@/utils/format";
import { Row } from "antd";
import React from "react";

interface SubBarIncomeInfoProps {
  totalIncome: number;
  cardFee: number;
  creditCard: number;
  cash: number;
  giftCard: number;
  loyalty: number;
  other: number;
}

interface IncomeItemProps {
  title: string;
  value: number;
  className?: string;
  icon: React.ReactNode;
}

const IncomeItem: React.FC<IncomeItemProps> = ({
  title,
  value,
  className,
  icon,
}) => {
  return (
    <Row className={`px-5 py-4 ${className}`}>
      {icon}
      <div className="flex flex-1 justify-between items-center ml-8">
        <span className="text-text-5 uppercase font-semibold text-lg">
          {formatMoney(value)}
        </span>
        <span className="text-text-4 uppercase font-semibold ">{title}</span>
      </div>
    </Row>
  );
};
const SubBarIncomeInfo: React.FC<SubBarIncomeInfoProps> = ({
  totalIncome,
  cardFee,
  creditCard,
  cash,
  giftCard,
  loyalty,
  other,
}) => {
  return (
    <div className="flex flex-1 flex-col gap-1 bg-white">
      <IncomeItem
        icon={<IcTotalIncome className="w-8 h-8" />}
        title="Total Income"
        value={totalIncome}
        className="bg-[#E6FAE2]"
      />
      <IncomeItem
        icon={<IcCardFee className="w-8 h-8" />}
        title="Card Fee"
        value={cardFee}
        className="bg-[#FDFEDB]"
      />
      <IncomeItem
        icon={<IcCreditCard className="w-8 h-8" />}
        title="Credit Card"
        value={creditCard}
        className="bg-[#FFEFEB]"
      />
      <IncomeItem
        icon={<IcCash className="w-8 h-8" />}
        title="Cash"
        value={cash}
        className="bg-[#EEF4FF]"
      />
      <IncomeItem
        icon={<IcGiftCard className="w-8 h-8" />}
        title="Gift Card"
        value={giftCard}
        className="bg-[#E4D3E7]"
      />
      <IncomeItem
        icon={<IcLoyalty className="w-8 h-8" />}
        title="Loyalty"
        value={loyalty}
        className="bg-[#F2CEE6]"
      />
      <IncomeItem
        icon={<IcMoney className="w-8 h-8" />}
        title="Other"
        value={other}
        className="bg-[#E5E3E6]"
      />
    </div>
  );
};

export default SubBarIncomeInfo;
