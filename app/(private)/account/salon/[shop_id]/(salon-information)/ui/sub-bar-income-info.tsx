import React from "react";
import { Col, Row, Typography } from "antd";
import IcMoney from "@/assets/icons/icMoney";
import { formatMoney } from "@/utils/format";

interface SubBarIncomeInfoProps {
  totalIncome: number;
  thisWeekEarned: number;
  salary: number;
  fees: number;
}

interface IncomeItemProps {
  title: string;
  value: number;
}

const IncomeItem: React.FC<IncomeItemProps> = ({ title, value }) => {
  return (
    <Row className="px-5 my-3">
      <IcMoney fill="white" className="w-8 h-8"/>
      <div className="text-text-1 ml-4">
        <p>{formatMoney(value)}</p>
        <p className="text-primary-4">{title}</p>
      </div>
    </Row>
  );
};
const SubBarIncomeInfo: React.FC<SubBarIncomeInfoProps> = ({
  totalIncome,
  thisWeekEarned,
  salary,
  fees,
}) => {
  return (
    <div className="flex flex-col gap-2">
        <IncomeItem title="Total Income" value={totalIncome} />
        <IncomeItem title="This Week Earned" value={thisWeekEarned} />
        <IncomeItem title="Salary" value={salary} />
        <IncomeItem title="Fees" value={fees} />
    </div>
  );
};

export default SubBarIncomeInfo;
