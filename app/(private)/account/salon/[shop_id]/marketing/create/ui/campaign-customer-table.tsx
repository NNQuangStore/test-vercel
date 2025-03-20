'use client';
import Table from "@/components/Table";
import { formatMoney } from "@/utils/format";
import React from "react";

export interface CustomerInfo {
  key?: string;
  name: string;
  phone: string;
  email: string;
  point: number;
}

interface CampaignCustomerTableProps {
  value?: CustomerInfo[];
  onChange?: (value: CustomerInfo[]) => void;
}
const CampaignCustomerTable: React.FC<CampaignCustomerTableProps> = ({
  value = [],
  onChange = () => undefined,
}) => {
  // const onDelete = (record: CustomerInfo) => {
  //   const newValue = value.filter(o => o.key !== record.key);
  //   onChange(newValue);
  // };

  const columns = [
    {
      title: "Customer Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Point",
      dataIndex: "point",
      key: "point",
      render: () => 0,
    },
    {
      title: "Spent",
      dataIndex: "spent",
      key: "spent",
      render: (value: number) => formatMoney(value),
    },
  ];
  return (
    <Table
      data={value}
      columns={columns}
      // actions={[{ type: "delete", onClick: onDelete }]}
    />
  );
};

export default CampaignCustomerTable;
