import Button from "@/components/Button";
import Input from "@/components/Input";
import React, { useState } from "react";

interface ReportSearchBarProps {
  onSearch: (searchData: {
    customer: string;
    phoneNumber: string;
    transactionNumber: string;
  }) => void;
}

const ReportSearchBar: React.FC<ReportSearchBarProps> = ({ onSearch }) => {
  const [customer, setCustomer] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [transactionNumber, setTransactionNumber] = useState<string>("");

  const handleSearch = () => {
    onSearch({ customer, phoneNumber, transactionNumber });
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Report</h2>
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
          <Input
            suffixIcon="searchIcon"
            placeholder="Last 4 digits phone number"
            value={phoneNumber}
            onChange={(value) => setPhoneNumber(value || "")}
          />
        </div>
        <div className="flex-1">
          <Input
            suffixIcon="searchIcon"
            placeholder="Transaction Number"
            value={transactionNumber}
            onChange={(value) => setTransactionNumber(value || "")}
          />
        </div>
        <Button secondary onClick={handleSearch}>
          <div className="px-6">Search</div>
        </Button>
      </div>
    </>
  );
};

export default ReportSearchBar;
