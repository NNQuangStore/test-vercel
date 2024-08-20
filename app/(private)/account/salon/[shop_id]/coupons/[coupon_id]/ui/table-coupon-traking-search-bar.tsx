import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import React, { useState } from "react";

interface TableCouponTrackingSearchBarProps {
  onSearch: (searchData: { customer: string; status: string }) => void;
}

const TableCouponTrackingSearchBar: React.FC<
  TableCouponTrackingSearchBarProps
> = ({ onSearch }) => {
  const [customer, setCustomer] = useState<string>("");
  const [status, setStatus] = useState<string>("all");

  const handleSearch = () => {
    onSearch({ customer, status });
  };

  return (
    <div className="mb-4">
      <h2 className="text-xl font-semibold mb-4">Coupon Tracking</h2>
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            suffixIcon="searchIcon"
            placeholder="Customer"
            value={customer}
            onChange={(value) => setCustomer(value || "")}
          />
        </div>
        <div className="flex-1">
          <Select
            value={status}
            options={[
              { value: "all", label: "All" },
              { value: "used", label: "Used" },
              { value: "pending", label: "Pending" },
              { value: "expired", label: "Expired" },
            ]}
            onChange={setStatus}
          />
        </div>
        <Button secondary onClick={handleSearch}>
          <div className="px-6">Search</div>
        </Button>
      </div>
    </div>
  );
};

export default TableCouponTrackingSearchBar;
