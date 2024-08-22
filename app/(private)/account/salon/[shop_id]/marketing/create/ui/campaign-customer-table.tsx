import Table from "@/components/Table";
import React from "react";

interface CustomerInfo {
  key: string;
  customerName: string;
  phone: string;
  email: string;
  point: number;
  group: string[];
}

interface CampaignCustomerTableProps {
  data: CustomerInfo[];
}
const CampaignCustomerTable: React.FC<CampaignCustomerTableProps> = ({
  data,
}) => {
  const onDelete = (record: CustomerInfo) => {
    console.log("onDelete", record);
  };
  const columns = [
    {
      title: "Customer Name",
      dataIndex: "customerName",
      key: "customerName",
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
      title: "Point",
      dataIndex: "point",
      key: "point",
    },
    {
      title: "Group",
      dataIndex: "group",
      key: "group",
      render: (group: string[]) => group.join(", "),
    },
  ];
  return (
    <Table
      data={data}
      columns={columns}
      actions={[{ type: "delete", onClick: onDelete }]}
    />
  );
};

export default CampaignCustomerTable;


export const mockCustomerData: CustomerInfo[] = [
  {
    key: "1",
    customerName: "Krishna Barbe",
    phone: "(405) 555-0128",
    email: "raines@optonline.net",
    point: 100,
    group: ["VIP", "Senior"],
  },
  {
    key: "2",
    customerName: "Marci Senter",
    phone: "(319) 555-0115",
    email: "crowemojo@hotmail.com",
    point: 100,
    group: ["VIP", "Senior"],
  },
  {
    key: "3",
    customerName: "Cyndy Lillibridge",
    phone: "(704) 555-0127",
    email: "frostman@mac.com",
    point: 100,
    group: ["VIP"],
  },
  {
    key: "4",
    customerName: "Francene Vandyne",
    phone: "(270) 555-0117",
    email: "ewaters@comcast.net",
    point: 100,
    group: ["VIP", "Senior"],
  },
  {
    key: "5",
    customerName: "Phyllis Godley",
    phone: "(629) 555-0129",
    email: "dowdy@yahoo.com",
    point: 100,
    group: ["VIP"],
  },
  {
    key: "6",
    customerName: "Leatrice Handler",
    phone: "(302) 555-0107",
    email: "bockelboy@att.net",
    point: 100,
    group: ["VIP"],
  },
  {
    key: "7",
    customerName: "Elanor Pera",
    phone: "(702) 555-0122",
    email: "sumdumass@gmail.com",
    point: 100,
    group: ["VIP"],
  },
  {
    key: "8",
    customerName: "Hannah Burress",
    phone: "(406) 555-0120",
    email: "adamk@yahoo.com",
    point: 100,
    group: ["VIP"],
  },
  {
    key: "9",
    customerName: "Tynisha Obey",
    phone: "(907) 555-0101",
    email: "miami@aol.com",
    point: 100,
    group: ["VIP"],
  },
  {
    key: "10",
    customerName: "Kylee Danford",
    phone: "(209) 555-0104",
    email: "chinthaka@hotmail.com",
    point: 100,
    group: ["VIP"],
  },
];
