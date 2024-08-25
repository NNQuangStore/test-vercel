import ArrowDown from "@/assets/icons/arrowDown";
import Switch from "@/components/Switch";
import Table from "@/components/Table";
import Dropdown from "antd/es/dropdown";
import Modal from "antd/es/modal";
import { MenuInfo } from "rc-menu/lib/interface";
import React from "react";
import { dropdownItems, statusOptions } from "../SmsTab/sms-campaign-table";

interface ItemCampaign {
  key: string;
  title: string;
  promotion: string;
  customerCount: number;
  emailQuantity: number;
  couponUsed: number;
  totalCost: string;
  createdDate: string;
  sendTime: string;
  status: "Sent" | "Pending" | "Cancel";
}
interface EmailCampaignTableProps {
  data: ItemCampaign[];
  onSelectedRowKeys: (selectedRowKeys: React.Key[]) => void;
}
const EmailCampaignTable: React.FC<EmailCampaignTableProps> = ({
  data,
  onSelectedRowKeys,
}) => {
  const showConfirmDialog = (
    key: string,
    newStatus: "Sent" | "Pending" | "Cancel"
  ) => {
    Modal.confirm({
      title: `Change Status to ${newStatus}?`,
      content: `Are you sure you want to change the status to  ${newStatus}?`,
      onOk: () => {
        //TODO:
        console.log(`Status changed to  ${newStatus}`);
      },
      onCancel() {
        //TODO:
      },
    });
  };

  const handleMenuClick = (e: MenuInfo) => {
    const newStatus = e.key as "Sent" | "Pending" | "Cancel";
    showConfirmDialog(e.key, newStatus);
  };

  const columns = [
    {
      title: "Title",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Promotion",
      dataIndex: "promotion",
      key: "promotion",
    },
    {
      title: "Customer",
      dataIndex: "customerCount",
      key: "customerCount",
    },
    {
      title: "Email Quantity",
      dataIndex: "emailQuantity",
      key: "emailQuantity",
    },
    {
      title: "Coupon Used",
      dataIndex: "couponUsed",
      key: "couponUsed",
      render: (text: string) => <span className="font-bold">{text}</span>,
    },
    {
      title: "Total Cost",
      dataIndex: "totalCost",
      key: "totalCost",
    },
    {
      title: "Created Date",
      dataIndex: "createdDate",
      key: "createdDate",
    },
    {
      title: "Send Time",
      dataIndex: "sendTime",
      key: "sendTime",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status: keyof typeof statusOptions) => (
        <Dropdown
          menu={{ items: dropdownItems, onClick: handleMenuClick }}
          trigger={["click"]}
        >
          <div
            className={`tag ${statusOptions[status].colorClass} flex justify-between`}
          >
            {statusOptions[status].label} <ArrowDown />
          </div>
        </Dropdown>
      ),
    },
  ];

  const onEdit = (record: any) => {
    console.log("onEdit", record);
  };

  const onDelete = (record: any) => {
    console.log("onDelete", record);
  };

  return (
    <div className="py-4">
      <Table
        data={data}
        scroll={{ x: 1500 }}
        columns={columns}
        actions={[
          {
            type: "custom",
            component: (record) => <Switch value={record?.active} />,
          },
          { type: "edit", onClick: onEdit },
          { type: "delete", onClick: onDelete },
        ]}
        rowSelection={{
          onChange(selectedRowKeys, selectedRows, info) {
            onSelectedRowKeys(selectedRowKeys);
          },
        }}
        rowKey="key"
      />
    </div>
  );
};

export default EmailCampaignTable;

export const mockCampaignData: ItemCampaign[] = [
  {
    key: "1",
    title: "Independence Day",
    promotion: "10%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 20,
    totalCost: "$10.00",
    createdDate: "01-07-2024",
    sendTime: "01-07-2024 08:01 PM",
    status: "Sent",
  },
  {
    key: "2",
    title: "Memorial Day",
    promotion: "$50.00",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "12-01-2024",
    sendTime: "12-01-2024 06:05 AM",
    status: "Sent",
  },
  {
    key: "3",
    title: "New Year's Day",
    promotion: "$10.00",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "11-17-2024",
    sendTime: "11-17-2024 06:16 PM",
    status: "Sent",
  },
  {
    key: "4",
    title: "Christmas Day",
    promotion: "$50.00",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "05-29-2024",
    sendTime: "05-29-2024 05:23 AM",
    status: "Sent",
  },
  {
    key: "5",
    title: "Labor Day",
    promotion: "20%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "12-25-2023",
    sendTime: "12-25-2023 11:43 AM",
    status: "Sent",
  },
  {
    key: "6",
    title: "Columbus Day",
    promotion: "15%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "06-19-2025",
    sendTime: "06-19-2025 11:17 AM",
    status: "Pending",
  },
  {
    key: "7",
    title: "Thanksgiving Day",
    promotion: "15%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "07-24-2024",
    sendTime: "07-24-2024 08:01 PM",
    status: "Cancel",
  },
  {
    key: "8",
    title: "Martin Luther King, Jr. Day",
    promotion: "15%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "02-27-2025",
    sendTime: "02-27-2025 12:27 PM",
    status: "Cancel",
  },
  {
    key: "9",
    title: "George Washington's Birthday",
    promotion: "15%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "05-05-2023",
    sendTime: "05-05-2023 09:40 PM",
    status: "Cancel",
  },
  {
    key: "10",
    title: "Veterans Day",
    promotion: "15%",
    customerCount: 100,
    emailQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "09-15-2023",
    sendTime: "09-15-2023 10:48 AM",
    status: "Cancel",
  },
];
