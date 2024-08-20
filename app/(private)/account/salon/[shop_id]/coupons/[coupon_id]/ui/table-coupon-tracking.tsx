import Table from "@/components/Table";
import { ColumnsType } from "antd/es/table";

export interface ICouponTrackingDataItem {
  key: string;
  customerName: string;
  customerPhone: string;
  usedDate: string;
  ticket: string;
  ticketAmount: string;
  discount: string;
  status: string;
}

interface TableCouponTrackingProps {
  data: ICouponTrackingDataItem[];
}
const columns: ColumnsType<ICouponTrackingDataItem> = [
  {
    title: "Customer Name",
    dataIndex: "customerName",
    key: "customerName",
    width: 200,
  },
  {
    title: "Customer Phone",
    dataIndex: "customerPhone",
    key: "customerPhone",
    width: 200,
  },
  {
    title: "Used Date",
    dataIndex: "usedDate",
    key: "usedDate",
    width: 150,
  },
  {
    title: "Ticket",
    dataIndex: "ticket",
    key: "ticket",
    width: 100,
  },
  {
    title: "Ticket Amount",
    dataIndex: "ticketAmount",
    key: "ticketAmount",
    width: 150,
  },
  {
    title: "Discount",
    dataIndex: "discount",
    key: "discount",
    width: 100,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    width: 150,
    render: (status) => {
      const getStatusTag = () => {
        switch (status) {
          case "Expired":
            return <div className="tag locked">Expired</div>;
          case "Pending":
            return <div className="tag orange">Pending</div>;
          default:
            return <div className="tag">Used</div>;
        }
      };

      return (
        <div className="flex flex-wrap gap-1">{getStatusTag()}</div>
      );
    },
  },
];
const scroll = { x: 1250 };
const TableCouponTracking: React.FC<TableCouponTrackingProps> = ({ data }) => {
  return (
    <div className="flex flex-1 flex-col bg-white rounded-sm px-8 py-2">
      <div className="mb-0 pt-4">
        <h2 className="text-xl font-semibold mb-4">Coupon Tracking</h2>
      </div>
      <Table
        data={data}
        scroll={scroll}
        columns={columns}
      />
    </div>
  );
};

export default TableCouponTracking;
