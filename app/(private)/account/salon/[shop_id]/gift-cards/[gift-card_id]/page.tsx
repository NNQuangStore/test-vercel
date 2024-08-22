"use client";
import Icon from "@/assets/icons";
import Button from "@/components/Button";
import Table from "@/components/Table";
import { Form, QRCode, TablePaginationConfig } from "antd";
import { ColumnsType } from "antd/es/table";

type FormType = {
  staff_name: string;
  customer_name: string;
  card_num: string;
  status: string;
  amount_spend: string;
};

type ITicketItem = {
  id: number;
  ticketNumber: string;
  customerName: string;
  customerPhone: string;
  amount: number;
  dateUsed: string;
  action: "Reset" | "Paid";
};

const ticketData: ITicketItem[] = [
  {
    id: 1,
    ticketNumber: "#123",
    customerName: "Elanor Pera",
    customerPhone: "(270) 555-0117",
    amount: 1000.0,
    dateUsed: "02-07-2024",
    action: "Reset",
  },
  {
    id: 2,
    ticketNumber: "#122",
    customerName: "Brittni Lando",
    customerPhone: "(225) 555-0118",
    amount: 500.0,
    dateUsed: "03-31-2025",
    action: "Paid",
  },
  {
    id: 3,
    ticketNumber: "#110",
    customerName: "Charolette Hanlin",
    customerPhone: "(205) 555-0100",
    amount: 500.0,
    dateUsed: "12-17-2024",
    action: "Paid",
  },
  {
    id: 4,
    ticketNumber: "#107",
    customerName: "Darcel Ballentine",
    customerPhone: "(219) 555-0114",
    amount: 500.0,
    dateUsed: "06-29-2024",
    action: "Paid",
  },
  {
    id: 5,
    ticketNumber: "#105",
    customerName: "Maryland Winkles",
    customerPhone: "(303) 555-0105",
    amount: 500.0,
    dateUsed: "12-25-2024",
    action: "Paid",
  },
  {
    id: 6,
    ticketNumber: "#100",
    customerName: "Lauralee Quintero",
    customerPhone: "(671) 555-0110",
    amount: 500.0,
    dateUsed: "07-19-2025",
    action: "Paid",
  },
  {
    id: 7,
    ticketNumber: "#97",
    customerName: "Augustina Midgett",
    customerPhone: "(319) 555-0115",
    amount: 500.0,
    dateUsed: "10-21-2024",
    action: "Paid",
  },
  {
    id: 8,
    ticketNumber: "#75",
    customerName: "Chantal Shelburne",
    customerPhone: "(207) 555-0119",
    amount: 500.0,
    dateUsed: "09-30-2025",
    action: "Paid",
  },
  {
    id: 9,
    ticketNumber: "#65",
    customerName: "Marci Senter",
    customerPhone: "(684) 555-0102",
    amount: 500.0,
    dateUsed: "08-10-2023",
    action: "Paid",
  },
];

export default function Page() {
  const [form] = Form.useForm();
  const columns: ColumnsType<ITicketItem> = [
    {
      title: "Ticket Number",
      dataIndex: "ticketNumber",
      key: "ticketNumber",
      className: "text-link",
    },
    {
      title: "Customer Name",
      dataIndex: "customerName",
      key: "customerName",
      render: (customerName) => (
        <span className="font-medium">{customerName}</span>
      ),
    },
    {
      title: "Customer Phone",
      dataIndex: "customerPhone",
      key: "customerPhone",
    },
    {
      title: "Amount",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number) => `$${amount.toFixed(2)}`,
    },
    {
      title: "Date Used",
      dataIndex: "dateUsed",
      key: "dateUsed",
    },
    {
      title: "Action",
      dataIndex: "action",
      key: "action",
      render: (action: "Reset" | "Paid") => (
        <div className="text-bold">{action}</div>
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
            <div className="text-text-4 font-semibold text-base">
              Gift Card Detail
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="rounded-[5px] border-solid border-[1px] border-neutral-5 bg-primary-5 shadow-custom">
          <div className="px-6 py-4 flex justify-between items-center gap-2">
            <div className="flex-grow">
              <div className="flex gap-4">
                <QRCode
                  color="white"
                  bordered={false}
                  size={140}
                  value="https://ant.design/"
                />
                <div className="flex flex-col justify-between">
                  <div className="flex items-center">
                    <div className="text-text-1 text-2xl font-semibold">
                      123456789064
                    </div>
                    <Button icon="copySecondary" primary />
                  </div>
                  <div>
                    <div className="grid gap-x-4 gap-y-1 grid-cols-[auto_1fr] grid-rows-[auto_auto_auto] text-text-1">
                      <div className="col-start-1 col-end-2 row-start-1 row-end-2 flex items-center">
                        <div className="text-text-2">Customer:</div>
                      </div>
                      <div className="col-start-2 col-end-3 row-start-1 row-end-2 flex items-center">
                        <div className="font-semibold whitespace-nowrap">
                          Lucy (743) 234-1356
                        </div>
                      </div>
                      <div className="col-start-1 col-end-2 row-start-2 row-end-3 flex items-center">
                        <div className="text-text-2">Staff:</div>
                      </div>
                      <div className="col-start-2 col-end-3 row-start-2 row-end-3 flex items-center">
                        <div className="font-semibold whitespace-nowrap">
                          Marx Hershey
                        </div>
                      </div>
                      <div className="col-start-1 col-end-2 row-start-3 row-end-4 flex items-center">
                        <div className="flex gap-1 items-center p-1 rounded-[5px] bg-[#fff3]">
                          <Icon type="onlineICon" />
                          <div className="text-lg">Online</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-8 flex-grow h-fit">
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl">Amount</div>
                  <div className="rounded-[2px] bg-primary-bg-2 p-1 flex items-center justify-center text-primary-5">
                    24h
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl font-semibold">100</div>
                  <div className="px-1 py-[2px] flex gap-1 items-center rounded-[5px] bg-success-1">
                    <Icon type="increaseIcon" />
                    <div className="text-success-5 text-base font-medium">
                      15.12%
                    </div>
                  </div>
                </div>
              </div>
              <div className="divide-solid border-r-[1px] border-border-3" />
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl">Redeemed</div>
                  <div className="rounded-[2px] bg-primary-bg-2 p-1 flex items-center justify-center text-primary-5">
                    24h
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl font-semibold">
                    $1,100.00
                  </div>
                  <div className="px-1 py-[2px] flex gap-1 items-center rounded-[5px] bg-error-1">
                    <Icon type="decreaseIcon" />
                    <div className="text-success-5 text-base font-medium">
                      3.00%
                    </div>
                  </div>
                </div>
              </div>
              <div className="divide-solid border-r-[1px] border-border-3" />
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl">Balance</div>
                  <div className="rounded-[2px] bg-primary-bg-2 p-1 flex items-center justify-center text-primary-5">
                    24h
                  </div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl font-semibold">
                    2,000
                  </div>
                  <div className="px-1 py-[2px] flex gap-1 items-center rounded-[5px] bg-error-1">
                    <Icon type="decreaseIcon" />
                    <div className="text-success-5 text-base font-medium">
                      3.00%
                    </div>
                  </div>
                </div>
              </div>
              <div className="divide-solid border-r-[1px] border-border-3" />
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl">Expiration</div>
                </div>
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl font-semibold">
                    10-24-2024
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-4 flex-grow flex-wrap items-center justify-center">
              <Button icon="deleteGray" outline>
                Delete
              </Button>
              <Button secondary icon="reset">
                Reset
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="py-6 px-4 flex flex-col gap-6 bg-neutral-1 border-[1px] border-solid border-border-3">
          <div className="flex justify-between items-center">
            <div className="text-text-5 text-2xl font-medium">
              HISTORY GIFT CARD
            </div>
            <div>date filter</div>
          </div>

          <div>
            <Table
              onChange={handleChange}
              data={ticketData}
              rowKey={(record) => record?.id}
              columns={columns}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
