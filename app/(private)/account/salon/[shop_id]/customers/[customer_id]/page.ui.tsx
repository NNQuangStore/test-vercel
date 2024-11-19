"use client";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import useConfirmModal from "@/components/Modal/ConfirmModal/useConfirmModal";
import Icon from "@/assets/icons";
import Table from "@/components/Table";
import EditCustomer, { useEditCustomerDetailRef } from "./ui/EditCustomer";

const salons = [
  {
    uuid: "112",
    ticket: "#112",
    dateTime: "03-10-2021 11:43AM",
    staff: "Darcel Ballentine",
    services: "Nail Art",
    price: "$150.00 $100.00",
    tip: "$10.00",
    pointEarned: "100",
    paymentType: "Loyalty, Cash",
  },
  {
    uuid: "111",
    ticket: "#111",
    dateTime: "03-10-2021 8:01PM",
    staff: "Roselle Ehrman",
    services: "Nail Strengthener Treatment",
    price: "$200.00",
    tip: "$5.00",
    pointEarned: "200",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "105",
    ticket: "#105",
    dateTime: "02-24-2021 11:17AM",
    staff: "Chieko Chute",
    services: "Manicure",
    price: "$50.00",
    tip: "$5.00",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "103",
    ticket: "#103",
    dateTime: "03-07-2021 12:27PM",
    staff: "Rochel Foose",
    services: "Matte Nails",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "86",
    ticket: "#86",
    dateTime: "02-26-2021 9:40PM",
    staff: "Hannah Burress",
    services: "Nail Extensions",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "83",
    ticket: "#83",
    dateTime: "03-01-2021 6:05AM",
    staff: "Charolette Hanlin",
    services: "French Manicure/Pedicure",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "80",
    ticket: "#80",
    dateTime: "03-05-2021 6:16PM",
    staff: "Krishna Barbe",
    services: "Shellac Manicure/Pedicure",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "74",
    ticket: "#74",
    dateTime: "03-07-2021 5:23AM",
    staff: "Cyndy Lillibridge",
    services: "Kid's Manicure/Pedicure",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "68",
    ticket: "#68",
    dateTime: "03-08-2021 8:01PM",
    staff: "Chantal Shelburne",
    services: "Luxury Nail Packages",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
  {
    uuid: "53",
    ticket: "#53",
    dateTime: "03-03-2021 10:48AM",
    staff: "Sanjuan Ordonez",
    services: "Round Nails",
    price: "$50.00",
    tip: "--",
    pointEarned: "50",
    paymentType: "Credit Card 1234",
  },
];

export default function Page() {
  const params = useParams();
  const [modalRef, modalContext] = useConfirmModal();
  const customer_id = params.customer_id as string;

  const editCustomerRef = useEditCustomerDetailRef();
  const onDelete = () => {
    //   if (!customerDetails) return;
    modalRef.current?.openModal({
      title: "Are you sure want to delete this customer?",
      subTitle: `Customer: 'name customer`,
      okText: "Yes",
      cancelText: "No",
      onConfirm: () => console.log("delete"),
    });
  };

  // const onEdit = (record: IAccountSalonItem) => {
  //   editSalonRef.current?.open(record?.uuid);
  // };

  return (
    <div className="px-[50px] py-10 bg-primary-bg-0">
      <div className="flex gap-4">
        <div className="h-9 flex items-center">
          <Icon type="arrowLeftBackpage" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="text-text-5 font-semibold text-[24px]">
            Citron Organic Nail Lounge Salon
          </div>
          <div className="text-text-4 font-semibold text-base">
            Customer Detail
          </div>
        </div>
      </div>
      <div className="mt-8">
        <div className="rounded-[5px] px-6 py-6 bg-primary-5 shadow-custom border-[1px] border-solid border-neutral-5">
          <div className="flex justify-between -m-1 items-center">
            <div className="flex items-start gap-2 flex-grow m-1">
              <Icon type="largeAccountIcon" />
              <div className="flex flex-col gap-1">
                <div className="text-text-1 text-2xl font-semibold">
                  Krishna Barbe
                </div>
                <div className="text-text-2">(209) 555-0104</div>
                <div className="text-text-2">john.jacob@gmail.com</div>
                <div className="p-2 rounded-[5px] bg-[#ffffff33] text-text-1 text-lg">
                  VIP Group, Student
                </div>
              </div>
            </div>
            <div className="flex gap-8 flex-grow m-1 h-fit">
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <div className="text-text-1 text-2xl">Tickets</div>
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
                  <div className="text-text-1 text-2xl">Amount Spend</div>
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
                  <div className="text-text-1 text-2xl">Point</div>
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
            </div>
            <div className="flex gap-4 flex-grow m-1 flex-wrap items-center justify-center">
              <Button icon="deleteGray" outline onClick={onDelete}>
                Delete Customer
              </Button>
              <Button
                secondary
                icon="edit"
                onClick={() => editCustomerRef.current?.open(customer_id)}
              >
                Edit Information
              </Button>
            </div>
          </div>
        </div>
        <div className="px-6 py-8 flex flex-col gap-6 bg-neutral-2 border-[1px] border-solid border-neutral-5 shadow-custom">
          {/* <div className="text-text-5 text-2xl font-bold">Account's Salons</div> */}
          <div>
            <Table
              pagination={false}
              data={salons}
              rowKey={(record) => record?.uuid}
              columns={[
                {
                  title: "Ticket",
                  dataIndex: "ticket",
                },
                {
                  title: "Date & Time",
                  dataIndex: "dateTime",
                },
                {
                  title: "Staff",
                  dataIndex: "staff",
                  render: (text) => (
                    <span>
                      <Icon type="redCirclePerson" /> {text}
                    </span>
                  ),
                },
                {
                  title: "Services",
                  dataIndex: "services",
                },
                {
                  title: "Price",
                  dataIndex: "price",
                },
                {
                  title: "TIP",
                  dataIndex: "tip",
                },
                {
                  title: "Point Earned",
                  dataIndex: "pointEarned",
                },
                {
                  title: "Payment Type",
                  dataIndex: "paymentType",
                },
              ]}
            />
          </div>
        </div>
      </div>
      <EditCustomer accountId={customer_id} ref={editCustomerRef} />
      {modalContext}
    </div>
  );
}
