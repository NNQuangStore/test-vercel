"use client";
import Icon from "@/assets/icons";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Table from "@/components/Table";
import { useParams } from "next/navigation";
import { IStaffItem, useGetListStaff } from "./services/getListStaffs";
import { ColumnsType, TablePaginationConfig } from "antd/es/table";
import Select from "@/components/Select";
import { Form } from "antd";
import { useState } from "react";
import { useSalonContext } from "../../services/useDetailContext";

type FormType = {
  staff_name: string;
  position: string;
  salary_type: string;
};

export default function Page() {
  const [form] = Form.useForm();
  const salonContext = useSalonContext();
  const { shop_id = "" } = useParams();
  const data = useGetListStaff(shop_id as string, { page: 1, pageSize: 10 });
  const [isShowCode, setIsShowCode] = useState(false);

  const showCode = () => {
    setIsShowCode(!isShowCode);
  };

  const columns: ColumnsType<IStaffItem> = [
    {
      title: "First Name",
      dataIndex: "firstName",
      key: "firstName",
    },
    {
      title: "Last Name",
      dataIndex: "lastName",
      key: "lastName",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "DOB",
      dataIndex: "dob", // Add a DOB field to your IStaffItem if it doesn't exist or map it from another field
      key: "dob",
    },
    {
      title: (
        <div className="flex gap-[6px] items-center">
          <span>PIN Code</span>
          <div className="cursor-pointer select-none" onClick={showCode}>
            <Icon type="eyeShow" />
          </div>
        </div>
      ),
      dataIndex: "pin",
      key: "pin",
      render: (text) => <span> {isShowCode ? text : "****"}</span>, // Masked PIN Code
    },
    {
      title: "Position",
      dataIndex: "positionName",
      key: "positionName",
    },
    {
      title: "Create Date",
      dataIndex: "createDate", // Add a Create Date field to your IStaffItem if it doesn't exist or map it from another field
      key: "createDate",
    },
    {
      title: "Salary",
      dataIndex: "salary", // Assuming salary is calculated or mapped from `value` or other fields
      key: "salary",
      className: "text-bold",
    },
  ];

  const handleChange = (pagination: TablePaginationConfig) => {
    console.log("pagination", pagination);
    // call api here or onChange write inside hook get list
  };

  const handleSearch = (data: FormType) => {
    console.log("data", data);
    // call api here or onSearch write inside hook get list
  };

  return (
    <div className="px-[50px] py-10 bg-primary-bg-0">
      <div className="flex justify-between items-start">
        <div className="flex gap-4 cursor-pointer">
          <div className="h-9 flex items-center">
            <Icon type="arrowLeftBackpage" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="text-text-5 font-semibold text-[24px]">
              {(salonContext.data?.companyName || '') + " Salon"}
            </div>
            <div className="text-text-4 font-semibold text-base">Employees</div>
          </div>
        </div>

        <Button icon="export" secondary>
          Export
        </Button>
      </div>

      <div className="mt-6">
        <div className="py-6 px-4 flex flex-col gap-6 bg-neutral-1 border-[1px] border-solid border-border-3">
          <div className="text-text-5 text-2xl font-medium">
            Employees (400)
          </div>
          <Form form={form} onFinish={handleSearch}>
            <div className="flex justify-between items-center gap-6">
              <div className="w-full">
                <Input placeholder="Staff Name" name={"staff_name"} />
              </div>
              <div className="w-full">
                <Select placeholder="All Position" name={"position"} />
              </div>
              <div className="w-full">
                <Select placeholder="All Salary Type" name={"salary_type"} />
              </div>
              <div className="min-w-[148px]">
                <Button fullWidth secondary type="submit">
                  Search
                </Button>
              </div>
            </div>
          </Form>
          <div>
            <Table
              onChange={handleChange}
              // pagination={false}
              data={[]}
              rowKey={(record) => record?.id}
              columns={columns}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
