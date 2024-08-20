import Table from "@/components/Table";
import { Pagination, Select } from "antd";
import React, { useState } from "react";
import ReportSearchBar from "../common/report-search-bar";

const { Option } = Select;

interface Report {
  key: string;
  customerName: string;
  phone: string;
  transaction: string;
  services: string;
  staffs: string;
  depositAmount: string;
  roi: string;
  timeBooking: string;
}

interface ReportCustomerTableListProps {
  reports: Report[];
  total: number;
}

const RBReportCustomerTableList: React.FC<ReportCustomerTableListProps> = ({ reports, total }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const onPaginationChange = (page: number, pageSize?: number) => {
    setCurrentPage(page);
    if (pageSize) {
      setPageSize(pageSize);
    }
  };

  const onPageSizeChange = (value: number) => {
    setPageSize(value);
    setCurrentPage(1);
  };

  return (
    <div className="mx-auto p-4">
      <ReportSearchBar onSearch={console.log} />
      <div className="mt-8">
        <Table
          pagination={false}
          data={reports.slice((currentPage - 1) * pageSize, currentPage * pageSize)}
          scroll={{ x: 1500 }}
          columns={[
            {
              title: "Customer Name",
              dataIndex: "customerName",
              key: "customerName",
              className: "text-link font-medium",
              width: 200,
            },
            {
              title: "Phone",
              dataIndex: "phone",
              key: "phone",
              width: 200,
            },
            {
              title: "Transaction",
              dataIndex: "transaction",
              key: "transaction",
              width: 100,
            },
            {
              title: "Services",
              dataIndex: "services",
              key: "services",
              width: 200,
            },
            {
              title: "Staffs",
              dataIndex: "staffs",
              key: "staffs",
              width: 200,
            },
            {
              title: "Deposit Amount",
              dataIndex: "depositAmount",
              key: "depositAmount",
              width: 150,
            },
            {
              title: "R.O.I",
              dataIndex: "roi",
              key: "roi",
              width: 100,
            },
            {
              title: "Time Booking",
              dataIndex: "timeBooking",
              key: "timeBooking",
              width: 200,
            },
          ]}
        />
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center">
            <span>Displaying</span>
            <Select
              value={pageSize}
              onChange={onPageSizeChange}
              style={{ margin: '0 8px', width: 80 }}
            >
              <Option value={2}>2</Option>
              <Option value={5}>5</Option>
              <Option value={10}>10</Option>
              <Option value={50}>50</Option>
            </Select>
            <span>of {total} bookings</span>
          </div>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={total}
            onChange={onPaginationChange}
            showSizeChanger={false}
          />
        </div>
      </div>
    </div>
  );
};

export default RBReportCustomerTableList;