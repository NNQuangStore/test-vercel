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

type FormType = {
  staff_name: string;
  position: string;
  salary_type: string;
};

const dataTest = [
  {
    id: 1,
    firstName: "Krishna",
    lastName: "Barbe",
    phone: "(671) 555-0110",
    email: "adamk@me.com",
    dob: "07-25-1985",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "01-07-2024",
    salary: "60.33", // Example salary value
  },
  {
    id: 2,
    firstName: "Marx",
    lastName: "Hershey",
    phone: "(270) 555-0117",
    email: "jesse@comcast.net",
    dob: "06-15-1995",
    pin: 12345, // Masked PIN code
    positionName: "Admin",
    createDate: "12-31-2023",
    salary: "39.56", // Example salary value
  },
  {
    id: 3,
    firstName: "Marielle",
    lastName: "Wigington",
    phone: "(308) 555-0121",
    email: "raines@live.com",
    dob: "12-03-1998",
    pin: 12345, // Masked PIN code
    positionName: "Receptionist",
    createDate: "11-17-2023",
    salary: "45.00", // Example salary value
  },
  {
    id: 4,
    firstName: "Tyra",
    lastName: "Dhillon",
    phone: "(684) 555-0102",
    email: "mugwump@verizon.net",
    dob: "08-29-1992",
    pin: 12345, // Masked PIN code
    positionName: "Manager",
    createDate: "05-29-2024",
    salary: "70.00", // Example salary value
  },
  {
    id: 5,
    firstName: "Freida",
    lastName: "Varnes",
    phone: "(480) 555-0103",
    email: "jfriedl@me.com",
    dob: "11-08-1979",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "12-25-2023",
    salary: "55.00", // Example salary value
  },
  {
    id: 6,
    firstName: "Aileen",
    lastName: "Fullbright",
    phone: "(302) 555-0107",
    email: "rande@gmail.com",
    dob: "05-06-1993",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "06-19-2024",
    salary: "65.00", // Example salary value
  },
  {
    id: 7,
    firstName: "Tynisha",
    lastName: "Obey",
    phone: "(704) 555-0127",
    email: "fglock@yahoo.ca",
    dob: "03-12-1990",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "07-24-2024",
    salary: "60.00", // Example salary value
  },
  {
    id: 8,
    firstName: "Janetta",
    lastName: "Rotolo",
    phone: "(207) 555-0119",
    email: "grothoff@icloud.com",
    dob: "10-19-1984",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "02-27-2024",
    salary: "55.00", // Example salary value
  },
  {
    id: 9,
    firstName: "Charolette",
    lastName: "Hanlin",
    phone: "(208) 555-0112",
    email: "aibrahim@verizon.net",
    dob: "09-21-1982",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "05-05-2023",
    salary: "58.00", // Example salary value
  },
  {
    id: 10,
    firstName: "Georgette",
    lastName: "Strobel",
    phone: "(629) 555-0129",
    email: "evans@me.com",
    dob: "02-10-1987",
    pin: 12345, // Masked PIN code
    positionName: "Technician",
    createDate: "09-15-2023",
    salary: "57.00", // Example salary value
  },
];

export default function Page() {
  const [form] = Form.useForm();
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
              Citron Organic Nail Lounge Salon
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
              data={dataTest}
              rowKey={(record) => record?.id}
              columns={columns}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
