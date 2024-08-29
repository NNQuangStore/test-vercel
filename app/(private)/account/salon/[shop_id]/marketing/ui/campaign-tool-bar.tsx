import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import { Form } from "antd";
import React, { useState } from "react";
import { ECampaignStatus } from "./campaign-table";

export interface IFormValue {
  title: string;
  status: string | null;
}

export interface CampaignToolBarProps {
  type?: "EMAIL" | "SMS";
  onSearch: (searchData: IFormValue) => void;
  onCreate: () => void;
}

const CampaignToolBar: React.FC<CampaignToolBarProps> = ({
  type = "SMS",
  onSearch,
  onCreate,
}) => {
  const [form] = Form.useForm();

  const handleFinish = (value: IFormValue) => {
    onSearch({
      title: value.title,
      status: value.status === 'All' ? null : value.status,
    })
  };

  return (
    <>
      <Form form={form} onFinish={handleFinish} className="flex gap-3" initialValues={{ status: 'All' }}>
        <div className="flex-1">
          <Form.Item noStyle name={'title'}>
            <Input
              suffixIcon="searchIcon"
              placeholder="Title"
            />
          </Form.Item>
        </div>
        <div className="flex-1">
          <Form.Item noStyle name={'status'}>
            <Select
              options={[
                { value: "All", label: "All Type" },
                { value: ECampaignStatus.SENT, label: "Sent" },
                { value: ECampaignStatus.PENDING, label: "Pending" },
                { value: ECampaignStatus.APPROVED, label: "Approved" },
              ]}
            />
          </Form.Item>
        </div>
        <Button type="button" secondary onClick={() => form.submit()}>
          <div className="px-6">Search</div>
        </Button>
        <Button type="button" primary icon="plus" onClick={onCreate}>
          Create {type==='SMS'?'SMS':'Email'} Campaign
        </Button>
      </Form>
    </>
  );
};

export default CampaignToolBar;
