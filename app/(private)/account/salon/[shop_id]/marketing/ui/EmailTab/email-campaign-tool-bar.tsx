import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import React, { useState } from "react";

interface EmailCampaignToolBarProps {
  onSearch: (searchData: {
    title: string;
    promotionType: string;
    status: string;
  }) => void;
  onDelete: () => void;
  onCreate: () => void;
}

const EmailCampaignToolBar: React.FC<EmailCampaignToolBarProps> = ({
  onSearch,
  onDelete,
  onCreate,
}) => {
  const [title, setTitle] = useState<string>("");
  const [promotionType, setPromotionType] = useState<string>("All");
  const [status, setStatus] = useState<string>("All");

  const handleSearch = () => {
    onSearch({ title, promotionType, status });
  };

  return (
    <>
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            suffixIcon="searchIcon"
            placeholder="Title"
            value={title}
            onChange={(value) => setTitle(value || "")}
          />
        </div>
        <div className="flex-1">
          <Select
            options={[
              { value: "All", label: "Promotion Type" },
              { value: "Dollar", label: "Dollar ($)" },
              { value: "Percent", label: "Percent (%)" },
            ]}
            value={promotionType}
            onChange={setPromotionType}
          />
        </div>
        <div className="flex-1">
          <Select
            options={[
              { value: "All", label: "All Type" },
              { value: "Sent", label: "Sent" },
              { value: "Pending", label: "Pending" },
              { value: "Cancel", label: "Cancel" },
            ]}
            value={status}
            onChange={setStatus}
          />
        </div>
        <Button secondary onClick={handleSearch}>
          <div className="px-6">Search</div>
        </Button>
        <Button outline icon="deleteGray" onClick={onDelete}>
          Choose To Delete
        </Button>
        <Button primary icon="plus" onClick={onCreate}>
          Create Email Campaign
        </Button>
      </div>
    </>
  );
};

export default EmailCampaignToolBar;
