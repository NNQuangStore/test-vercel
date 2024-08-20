import Table from "@/components/Table";
import React, { useMemo, useState } from "react";
import EmployeeListHeader from "./employee-list-header";
import { ColumnsType, TableRowSelection } from "antd/es/table/interface";
import { uniqueId } from "lodash";
import { useGetListStaff } from "../../employees/services/getListStaffs";
import { useParams } from "next/navigation";
import { formatPhoneNumber } from "@/utils/format";
interface IUIEmployeeItem {
  key: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dob: string;
  pinCode: string;
  salary: number;
  position: string;
  createDate: string;
}
const columns: ColumnsType<IUIEmployeeItem> = [
  {
    title: "First Name",
    dataIndex: "firstName",
    key: "firstName",
    className: "text-link font-medium",
    width: 200,
  },
  {
    title: "Last Name",
    dataIndex: "lastName",
    key: "lastName",
  },
  { title: "Phone", dataIndex: "phone", key: "phone", width: 200 },
  { title: "Email", dataIndex: "email", key: "email", width: 200 },
  {
    title: "PIN Code",
    dataIndex: "pinCode",
    key: "pinCode",
  },
  {
    title: "Salary",
    dataIndex: "salary",
    key: "salary",
  },
  {
    title: "Position",
    dataIndex: "position",
    key: "position",
  },
  {
    title: "Create Date",
    dataIndex: "createDate",
    key: "createDate",
  },
];
interface EmployeeListProps { }

const EmployeeList: React.FC<EmployeeListProps> = ({ }) => {
  const { shop_id = '' } = useParams();
  const staffRes = useGetListStaff(shop_id as string, { page: 1, pageSize: 10 });
  const employees = useMemo(() => staffRes.data?.map(o => ({
    key: o.id?.toString() || '',
    firstName: o.firstName,
    lastName: o.lastName,
    phone: formatPhoneNumber(o.phone),
    email: o.email,
    pinCode: o.pin?.toString() || '--',
    salary: 0,
    position: o.positionName,
    createDate: '--',
  } as IUIEmployeeItem)) || [], [staffRes.data])

  return (
    <div className="mx-auto p-4">
      <EmployeeListHeader total={staffRes.data?.length} />
      <div className="mt-8">
        <Table
          loading={staffRes.isLoading}
          pagination={false}
          data={employees}
          actions={[{ type: "edit" }, { type: "delete" }]}
          columns={columns}
        />
      </div>
    </div>
  );
};

export default EmployeeList;
