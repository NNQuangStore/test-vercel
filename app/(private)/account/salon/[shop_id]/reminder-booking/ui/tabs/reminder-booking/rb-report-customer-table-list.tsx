import Table from "@/components/Table";
import { Pagination, Select } from "antd";
import React, { useState } from "react";
import ReportSearchBar from "../common/report-search-bar";
import { formatMoney, parseDiscountLabel } from "@/utils/format";
import Button from "@/components/Button";
import ProductSoldModal, { useProductSoldModalRef } from "./product-sold-modal";

const { Option } = Select;
export interface IProductSoldData {
  click: number;
  soldAmountProducts: number;
  income: number;
  createdDate: string;
  address: string;
  receiverName: string;
  receiverPhone: string;
  arrivedDate: string;
  payment: {
    trans: string;
    createdDate: string;
    cardType: string;
    authCode: string;
    entryType: string;
    last4Card: string;
    amount: number;
  };
  products: {
    productId: string;
    title: string;
    price: number;
    imageUrl: string;
    discountValue?: number;
    discountType?: string;
    amount: number;
  }[];
};
interface Report {
  key: string;
  customerName: string;
  phone: string;
  transaction: string;
  services: string;
  depositAmount: string;
  timeBooking: string;
  spent: string;
  discount: string;
  shared: string;
  newReferral: string;
  remindersSent: number;
  productsSold: IProductSoldData,
  coupons: {
    discountValue: number;
    discountType: string;
  }
}

interface ReportCustomerTableListProps {
  reports: Report[];
  total: number;
}

const RBReportCustomerTableList: React.FC<ReportCustomerTableListProps> = ({ reports, total }) => {
  const productRef = useProductSoldModalRef();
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
              title: "Services",
              dataIndex: "services",
              key: "services",
              width: 200,
            },
            {
              title: "Deposit Amount",
              dataIndex: "depositAmount",
              key: "depositAmount",
              width: 150,
            },
            {
              title: "Discount",
              dataIndex: "discount",
              key: "discount",
              width: 200,
            },
            {
              title: "Amount Spent",
              dataIndex: "spent",
              key: "spent",
              width: 200,
            },
            {
              title: "Time Booking",
              dataIndex: "timeBooking",
              key: "timeBooking",
              width: 200,
            },
            {
              title: "Shared",
              dataIndex: "shared",
              key: "shared",
              width: 200,
            },
            {
              title: "New referral",
              dataIndex: "newReferral",
              key: "newReferral",
              width: 200,
            },
            {
              title: "Number of reminders sent",
              dataIndex: "remindersSent",
              key: "remindersSent",
              width: 200,
            },
            {
              title: "Products sold",
              dataIndex: "productsSold",
              key: "productsSold",
              width: 200,
              render(value: Report['productsSold']) {
                return <Button onClick={() => productRef.current?.open(value)} type="button" ghost >{formatMoney(value.income)}</Button>;
              },
            },
            {
              title: "Coupons",
              dataIndex: "coupons",
              key: "coupons",
              width: 200,
              render(value: Report['coupons']) {
                return parseDiscountLabel(value.discountValue, value.discountType, ' OFF');
              },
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
      <ProductSoldModal ref={productRef} />
    </div>
  );
};

export default RBReportCustomerTableList;