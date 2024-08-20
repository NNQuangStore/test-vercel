import Table from "@/components/Table";
interface TableData {
  salonName: string;
  businessName: string;
  phone: string;
  email: string;
  address: string;
  transactions: number;
  incomes: string;
  creditCards: string;
  cash: string;
  giftCards: string;
  loyaltyRedeems: string;
}
interface TableTopProps {
  data: TableData[];
}

const TableTop: React.FC<TableTopProps> = ({ data }) => {
  return (
    <div className="flex flex-1 flex-col bg-white rounded-sm px-8 py-2 mx-2">
      <h2 className="text-xl font-semibold my-6">Top 10 Best Salon Income</h2>
      <Table
        pagination={false}
        //@ts-ignore
        data={data}
        scroll={{ x: 2000 }}
        actions={[{ type: "edit" }, { type: "delete" }, { type: "pinCode" }]}
        columns={[
          {
            title: "Salon Name",
            dataIndex: "salonName",
            key: "salonName",
            className: "text-link font-medium",
            width: 200,
          },
          {
            title: "Business Name",
            dataIndex: "businessName",
            key: "businessName",
            className: "text-link font-medium",
            // render: (text, record) => (
            //   <Link href={`/shop/${record.index}`}>{text}</Link>
            // ),
          },
          { title: "Phone", dataIndex: "phone", key: "phone", width: 200 },
          { title: "Email", dataIndex: "email", key: "email", width: 200 },
          {
            title: "Address",
            dataIndex: "address",
            key: "address",
          },
          {
            title: "Transactions",
            dataIndex: "transactions",
            key: "transactions",
          },
          {
            title: "Incomes",
            dataIndex: "incomes",
            key: "incomes",
          },
          {
            title: "Credit Cards",
            dataIndex: "creditCards",
            key: "creditCards",
          },
          {
            title: "Cash",
            dataIndex: "cash",
            key: "cash",
          },
          {
            title: "Gift Cards",
            dataIndex: "giftCards",
            key: "giftCards",
          },
          {
            title: "Loyalty Redeems",
            dataIndex: "loyaltyRedeems",
            key: "loyaltyRedeems",
          },
        ]}
      />
    </div>
  );
};

export default TableTop;
export const mockTableTopData: TableData[] = [
  {
    salonName: "Citron Organic Nail Lounge",
    businessName: "Arlene McCoy",
    phone: "(209) 555-0104",
    email: "ustil@mail.ru",
    address: "Address sushi yammm Address sushi yammm",
    transactions: 0,
    incomes: "$259,765.24",
    creditCards: "$165,975.35",
    cash: "$56,767.99",
    giftCards: "$0.00",
    loyaltyRedeems: "$37,021.90",
  },
  {
    salonName: "Top Nails",
    businessName: "Floyd Miles",
    phone: "(239) 555-0108",
    email: "hamli@gmail.com",
    address: "Address sushi yammm",
    transactions: 0,
    incomes: "$242,816.27",
    creditCards: "$157,830.07",
    cash: "$52,612.07",
    giftCards: "$0.00",
    loyaltyRedeems: "$32,374.13",
  },
  {
    salonName: "My One Nail Spa",
    businessName: "Floyd Miles",
    phone: "(201) 555-0124",
    email: "uitaha@mail.ru",
    address: "",
    transactions: 0,
    incomes: "$234,478.28",
    creditCards: "$152,410.88",
    cash: "$48,410.88",
    giftCards: "$0.00",
    loyaltyRedeems: "$33,656.52",
  },
  {
    salonName: "Harmony Nails & Spa",
    businessName: "Floyd Miles",
    phone: "(684) 555-0102",
    email: "jole@gmail.com",
    address: "",
    transactions: 0,
    incomes: "$222,251.60",
    creditCards: "$144,463.54",
    cash: "$46,844.35",
    giftCards: "$0.00",
    loyaltyRedeems: "$30,943.71",
  },
  {
    salonName: "Super Nails",
    businessName: "Floyd Miles 2",
    phone: "(316) 555-0116",
    email: "ahana@mail.ru",
    address: "",
    transactions: 0,
    incomes: "$209,939.71",
    creditCards: "$136,460.82",
    cash: "$43,900.00",
    giftCards: "$0.00",
    loyaltyRedeems: "$29,578.89",
  },
  {
    salonName: "Beautiful Cuticle Nails & Spa",
    businessName: "Floyd Miles 23",
    phone: "(252) 555-0126",
    email: "seema@gmail.com",
    address: "",
    transactions: 0,
    incomes: "$203,767.99",
    creditCards: "$132,449.19",
    cash: "$42,374.13",
    giftCards: "$0.00",
    loyaltyRedeems: "$28,944.67",
  },
  {
    salonName: "LV Nails",
    businessName: "Floyd Miles 1223",
    phone: "(307) 555-0133",
    email: "imabela@gmail.com",
    address: "",
    transactions: 0,
    incomes: "$198,839.71",
    creditCards: "$130,244.92",
    cash: "$40,000.00",
    giftCards: "$0.00",
    loyaltyRedeems: "$28,594.79",
  },
  {
    salonName: "Aaliyah's Beauty Salon",
    businessName: "Floyd Miles",
    phone: "(217) 555-0113",
    email: "osgoodwy@gmail.com",
    address: "",
    transactions: 0,
    incomes: "$191,397.14",
    creditCards: "$124,408.16",
    cash: "$38,944.67",
    giftCards: "$0.00",
    loyaltyRedeems: "$28,044.31",
  },
  {
    salonName: "Cosmo Beauty Nail Bar DC",
    businessName: "Katien",
    phone: "(480) 555-0103",
    email: "fzaaaaa@gmail.com",
    address: "Address sushi yammm 12312312312",
    transactions: 0,
    incomes: "$187,170.47",
    creditCards: "$121,661.29",
    cash: "$38,044.31",
    giftCards: "$0.00",
    loyaltyRedeems: "$27,464.87",
  },
  {
    salonName: "Hip Nails",
    businessName: "KoKO",
    phone: "(704) 555-0127",
    email: "dric@gmail.com",
    address: "Address sushi yammm",
    transactions: 0,
    incomes: "$184,782.86",
    creditCards: "$120,118.64",
    cash: "$37,021.90",
    giftCards: "$0.00",
    loyaltyRedeems: "$27,642.32",
  },
];
