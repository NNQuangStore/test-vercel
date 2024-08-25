import ArrowDown from "@/assets/icons/arrowDown";
import Switch from "@/components/Switch";
import Table from "@/components/Table";
import { colorsSet } from "@/tailwind.config";
import { Modal } from "antd";
import Dropdown from "antd/es/dropdown";
import React from "react";
import { MenuInfo } from "rc-menu/lib/interface";

interface ItemCampaign {
  key: string;
  title: string;
  promotion: string;
  customer: number;
  smsQuantity: number;
  couponUsed: number;
  totalCost: string;
  createdDate: string;
  sendTime: string;
  status: "Sent" | "Pending" | "Cancel";
  active: boolean;
}

interface SmsCampainTableProps {
  data: ItemCampaign[];
  onSelectedRowKeys: (selectedRowKeys: React.Key[]) => void;
}

export const statusOptions = {
  Sent: {
    label: "Sent",
    colorClass: "blue",
    color: colorsSet["secondary-3"],
    background: colorsSet["primary-bg-1"],
  },
  Pending: {
    label: "Pending",
    colorClass: "orange",
    color: colorsSet["waring-6"],
    background: colorsSet["waring-5"],
  },
  Cancel: {
    label: "Cancel",
    colorClass: "locked",
    color: colorsSet["neutral-6"],
    background: colorsSet["neutral-5"],
  },
};

export const dropdownItems = Object.keys(statusOptions).map((status) => ({
  label: statusOptions[status as keyof typeof statusOptions].label,
  key: status,
  style: {
    color: statusOptions[status as keyof typeof statusOptions].color,
    background: statusOptions[status as keyof typeof statusOptions].background,
    fontWeight: "500",
    margin: "2px 0px",
  },
}));

const SmsCampainTable: React.FC<SmsCampainTableProps> = ({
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
    { title: "Title", dataIndex: "title", key: "title", width: 250 },
    {
      title: "Promotion",
      dataIndex: "promotion",
      key: "promotion",
      width: 200,
    },
    { title: "Customer", dataIndex: "customer", key: "customer", width: 200 },
    {
      title: "SMS Quantity",
      dataIndex: "smsQuantity",
      key: "smsQuantity",
      width: 250,
    },
    {
      title: "Coupon Used",
      dataIndex: "couponUsed",
      key: "couponUsed",
      width: 200,
    },
    {
      title: "Total Cost",
      dataIndex: "totalCost",
      key: "totalCost",
      width: 200,
    },
    {
      title: "Created Date",
      dataIndex: "createdDate",
      key: "createdDate",
      width: 250,
    },
    { title: "Send Time", dataIndex: "sendTime", key: "sendTime", width: 250 },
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

  return (
    <div className="py-4">
      <Table
        data={data}
        scroll={{ x: 1500 }}
        columns={columns}
        actions={[
          {
            type: "custom",
            component: (record: ItemCampaign) => (
              <Switch value={record?.active} />
            ),
          },
          {
            type: "edit",
            onClick: (record: any) => console.log("onEdit", record),
          },
          {
            type: "delete",
            onClick: (record: any) => console.log("onDelete", record),
          },
        ]}
        rowSelection={{
          onChange: (selectedRowKeys) => onSelectedRowKeys(selectedRowKeys),
        }}
        rowKey="key"
      />
    </div>
  );
};

export default SmsCampainTable;

export const mockCampaignTable: ItemCampaign[] = [
  {
    key: "1",
    title: "Independence Day",
    promotion: "10%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 20,
    totalCost: "$10.00",
    createdDate: "01-07-2024",
    sendTime: "01-07-2024 08:01 PM",
    status: "Sent",
    active: true,
  },
  {
    key: "2",
    title: "Memorial Day",
    promotion: "$50.00",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "12-01-2024",
    sendTime: "12-01-2024 06:05 AM",
    status: "Sent",
    active: false,
  },
  {
    key: "3",
    title: "New Year's Day",
    promotion: "$10.00",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "11-17-2024",
    sendTime: "11-17-2024 06:16 PM",
    status: "Sent",
    active: true,
  },
  {
    key: "4",
    title: "Christmas Day",
    promotion: "$50.00",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "05-29-2024",
    sendTime: "05-29-2024 05:23 AM",
    status: "Sent",
    active: false,
  },
  {
    key: "5",
    title: "Labor Day",
    promotion: "20%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "12-25-2023",
    sendTime: "12-25-2023 11:43 AM",
    status: "Sent",
    active: true,
  },
  {
    key: "6",
    title: "Columbus Day",
    promotion: "15%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "06-19-2025",
    sendTime: "06-19-2025 11:17 AM",
    status: "Pending",
    active: false,
  },
  {
    key: "7",
    title: "Thanksgiving Day",
    promotion: "15%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "07-24-2024",
    sendTime: "07-24-2024 08:01 PM",
    status: "Cancel",
    active: false,
  },
  {
    key: "8",
    title: "Martin Luther King, Jr. Day",
    promotion: "15%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "02-27-2025",
    sendTime: "02-27-2025 12:27 PM",
    status: "Cancel",
    active: false,
  },
  {
    key: "9",
    title: "George Washington's Birthday",
    promotion: "15%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "05-05-2023",
    sendTime: "05-05-2023 09:40 PM",
    status: "Cancel",
    active: false,
  },
  {
    key: "10",
    title: "Veterans Day",
    promotion: "15%",
    customer: 100,
    smsQuantity: 100,
    couponUsed: 0,
    totalCost: "$10.00",
    createdDate: "09-15-2023",
    sendTime: "09-15-2023 10:48 AM",
    status: "Cancel",
    active: false,
  },
];
