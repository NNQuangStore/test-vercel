"use client";
import Icon from "@/assets/icons";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import Table from "@/components/Table";
import TimePeriodSelector, {
  TimePeriodType,
} from "@/components/TimePeriodSelector";
import { Form, TablePaginationConfig } from "antd";
import { ColumnsType } from "antd/es/table";
import { useSalonContext } from "../../services/useDetailContext";

type FormType = {
  staff_name: string;
  customer_name: string;
  card_num: string;
  status: string;
  amount_spend: string;
};

type IGiftCardItem = {
  id: number | string;
  cardNumber: string;
  customer: string;
  phone: string;
  staff: string;
  amount: number;
  redeemed: number;
  issuedDate: string;
  lastIssued: string;
  expirationDate: string;
  resetTime: number;
  status: "Online" | "In-Store";
};

const giftCardData: IGiftCardItem[] = [
  {
    id: 1,
    cardNumber: "41304534",
    customer: "Krishna Barbe",
    phone: "(671) 555-0110",
    staff: "Marx Hershey",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "07-25-1985",
    lastIssued: "12-07-2024",
    expirationDate: "01-07-2024",
    resetTime: 2,
    status: "Online",
  },
  {
    id: 2,
    cardNumber: "72095259",
    customer: "Marx Hershey",
    phone: "(270) 555-0117",
    staff: "Lauralee Quintero",
    amount: 500,
    redeemed: 900.0,
    issuedDate: "06-15-1995",
    lastIssued: "12-31-2024",
    expirationDate: "12-31-2023",
    resetTime: 5,
    status: "In-Store",
  },
  {
    id: 3,
    cardNumber: "78325974",
    customer: "Marielle Wigington",
    phone: "(308) 555-0121",
    staff: "Cyndy Lillibridge",
    amount: 2890,
    redeemed: 7800.0,
    issuedDate: "12-03-1998",
    lastIssued: "12-17-2024",
    expirationDate: "11-17-2023",
    resetTime: 2,
    status: "Online",
  },
  {
    id: 4,
    cardNumber: "79740157",
    customer: "Tyra Dhillon",
    phone: "(684) 555-0102",
    staff: "Darcel Ballentine",
    amount: 60,
    redeemed: 250.0,
    issuedDate: "08-29-1992",
    lastIssued: "12-29-2024",
    expirationDate: "05-29-2024",
    resetTime: 1,
    status: "In-Store",
  },
  {
    id: 5,
    cardNumber: "35792510",
    customer: "Freida Varnes",
    phone: "(480) 555-0103",
    staff: "Leatrice Handler",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "11-08-1979",
    lastIssued: "12-25-2024",
    expirationDate: "12-25-2023",
    resetTime: 0,
    status: "Online",
  },
  {
    id: 6,
    cardNumber: "23482394",
    customer: "Aileen Fullbright",
    phone: "(302) 555-0107",
    staff: "Tyra Dhillon",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "05-06-1993",
    lastIssued: "06-19-2025",
    expirationDate: "06-19-2024",
    resetTime: 0,
    status: "In-Store",
  },
  {
    id: 7,
    cardNumber: "74969729",
    customer: "Tynisha Obey",
    phone: "(704) 555-0127",
    staff: "Annabel Rohan",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "03-12-1990",
    lastIssued: "12-24-2024",
    expirationDate: "07-24-2024",
    resetTime: 0,
    status: "Online",
  },
  {
    id: 8,
    cardNumber: "35803570",
    customer: "Janetta Rotolo",
    phone: "(207) 555-0119",
    staff: "Johnsie Jock",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "10-19-1984",
    lastIssued: "12-27-2024",
    expirationDate: "02-27-2024",
    resetTime: 0,
    status: "In-Store",
  },
  {
    id: 9,
    cardNumber: "64025801",
    customer: "Charolette Hanlin",
    phone: "(208) 555-0112",
    staff: "Brittni Lando",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "09-21-1982",
    lastIssued: "12-05-2023",
    expirationDate: "05-05-2023",
    resetTime: 0,
    status: "Online",
  },
  {
    id: 10,
    cardNumber: "30706374",
    customer: "Georgette Strobel",
    phone: "(629) 555-0129",
    staff: "Marielle Wigington",
    amount: 100,
    redeemed: 300.0,
    issuedDate: "02-10-1987",
    lastIssued: "12-15-2023",
    expirationDate: "09-15-2023",
    resetTime: 0,
    status: "Online",
  },
];

export default function Page() {
  const [form] = Form.useForm();
  const salonContext = useSalonContext();
  const columns: ColumnsType<IGiftCardItem> = [
    {
      title: "Card Number",
      dataIndex: "cardNumber",
      key: "cardNumber",
      className: "text-link",
    },
    {
      title: "Customer",
      dataIndex: "customer",
      key: "customer",
      render: (customer) => <span className="font-medium">{customer}</span>,
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Staff",
      dataIndex: "staff",
      key: "staff",
      render: (staff) => (
        <div className="flex gap-2 items-center">
          <Icon type="redCirclePerson" />
          <span>{staff}</span>
        </div>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      className: "text-bold",
    },
    {
      title: "Redeemed",
      dataIndex: "redeemed",
      key: "redeemed",
      render: (redeemed: number) => `$${redeemed.toFixed(2)}`,
    },
    {
      title: "Issued Date",
      dataIndex: "issuedDate",
      key: "issuedDate",
    },
    {
      title: "Last Issued",
      dataIndex: "lastIssued",
      key: "lastIssued",
    },
    {
      title: "Expiration Date",
      dataIndex: "expirationDate",
      key: "expirationDate",
    },
    {
      title: "Reset Time",
      dataIndex: "resetTime",
      key: "resetTime",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: "Online" | "In-Store") => (
        <div className="flex items-center gap-[6px]">
          <Icon
            type={status === "Online" ? "onlineIConSecondary" : "instoreIcon"}
          />
          <div className="text-success-1 font-medium whitespace-nowrap">
            {status}
          </div>
        </div>
      ),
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

  const onEdit = () => undefined;
  const onDelete = () => undefined;

  const handleTimeChange = (date: string | string[], type?: TimePeriodType) => {
    console.log("date", date);
    console.log("type", type);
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
            <div className="text-text-4 font-semibold text-base">
              Gift Cards
            </div>
          </div>
        </div>

        <div className="flex gap-6 items-center">
          {/* time filter here */}
          <TimePeriodSelector onChange={handleTimeChange} />
          <Button icon="export" secondary>
            Export
          </Button>
        </div>
      </div>

      <div className="mt-6">
        <div className="py-6 px-4 flex flex-col gap-6 bg-neutral-1 border-[1px] border-solid border-border-3">
          <div className="text-text-5 text-2xl font-medium">
            Employees (400)
          </div>
          <Form form={form} onFinish={handleSearch}>
            <div className="flex justify-between items-center gap-6">
              <div className="w-full">
                <Input
                  placeholder="Staff Name"
                  name={"staff_name"}
                  suffixIcon="searchIcon"
                />
              </div>
              <div className="w-full">
                <Input
                  placeholder="Customer Name"
                  name={"customer_name"}
                  suffixIcon="searchIcon"
                />
              </div>
              <div className="w-full">
                <Input
                  placeholder="Card Number"
                  name={"card_num"}
                  suffixIcon="searchIcon"
                />
              </div>
              <div className="w-full">
                <Select placeholder="Status" name={"status"} />
              </div>
              <div className="w-full">
                <Select placeholder="Amount Spent" name={"amount_spend"} />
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
              data={giftCardData}
              rowKey={(record) => record?.id}
              columns={columns}
              actions={[
                { type: "edit", onClick: onEdit },
                { type: "delete", onClick: onDelete },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
