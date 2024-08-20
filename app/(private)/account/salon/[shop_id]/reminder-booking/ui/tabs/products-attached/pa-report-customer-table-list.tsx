import Table from "@/components/Table";
import { Pagination, Select } from "antd";
import React, { useState } from "react";
import ReportSearchBar from "../common/report-search-bar";
import { formatMoney } from "@/utils/format";

const { Option } = Select;

interface Report {
  key: string;
  customerName: string;
  phone: string;
  address: string;
  transaction: string;
  product: string;
  price: number;
  transactionTime: string;
  deliveriedTime: string;
  status: number;
}

interface PAReportCustomerTableListProps {
  reports: Report[];
  total: number;
}

const PAReportCustomerTableList: React.FC<PAReportCustomerTableListProps> = ({
  reports,
  total,
}) => {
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
          data={reports.slice(
            (currentPage - 1) * pageSize,
            currentPage * pageSize
          )}
          scroll={{ x: 2000 }}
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
              title: "Address",
              dataIndex: "address",
              key: "address",
              width: 200,
            },
            {
              title: "Transaction",
              dataIndex: "transaction",
              key: "transaction",
              width: 100,
            },
            {
              title: "Product",
              dataIndex: "product",
              key: "product",
              width: 200,
            },
            {
              title: "Price",
              dataIndex: "price",
              key: "price",
              width: 150,
              render: (price: number) => {
                return formatMoney(price);
              },
            },
            {
              title: "Transaction Time",
              dataIndex: "transactionTime",
              key: "transactionTime",
              width: 200,
            },
            {
              title: "Delivered Time",
              dataIndex: "deliveriedTime",
              key: "deliveriedTime",
              width: 200,
            },
            {
              title: "Status",
              dataIndex: "status",
              key: "status",
              width: 100,
              render: (status: number) => {
                return(status == 0 ?  <div className="tag">On Delivery</div> :  <div className="tag locked">Delivered</div>) 
              }
            },
          ]}
        />
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center">
            <span>Displaying</span>
            <Select
              value={pageSize}
              onChange={onPageSizeChange}
              style={{ margin: "0 8px", width: 80 }}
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

export default PAReportCustomerTableList;
