"use client";
import Button from "@/components/Button";
import { PageHeader } from "@/components/Header/page-header";
import Input from "@/components/Input";
import { generateRandomNumberCode } from "@/utils/random";
import { Card, DatePicker, Form } from "antd";
import { Dayjs } from "dayjs";
import dynamic from "next/dynamic";
import { useParams, useRouter } from "next/navigation";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

import CampaignCustomerTable, {
  mockCustomerData,
} from "../ui/campaign-customer-table";
import CampaignCustomerTableToolBar from "../ui/campaign-customer-table-toolbar";
import CampaignSendCoupon from "../ui/campaign-send-coupon";
import Label from "../ui/label";

const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";

const editorStyle: React.CSSProperties = {
  height: "150px",
  resize: "vertical",
};

const toolbarOptions = [
  [
    { header: [1, 2, 3, 4, 5, 6, false] },
    "bold",
    "italic",
    "underline",
    "strike",
    "clean",
  ],
  [{ list: "ordered" }, { list: "bullet" }, { align: [] }],
  [{ color: [] }, { background: [] }],
  ["link", "image", "video", "blockquote", "code-block"],
];

export interface SmsCouponFormValues {
  title: string;
  message: string;
  sendDate: Dayjs;
  imageOption: string;
  imageCoupon: string;
  couponCode: string;
  discountValue: number;
  discountType: "DOLLAR" | "PERCENT";
  promotion: number;
  titleCoupon: string;
  subtitleCoupon: string;
  expiresDateCoupon: Dayjs;
  textCoupon: string;
}

export default function Page() {
  const [form] = Form.useForm<SmsCouponFormValues>();
  const { shop_id = "" } = useParams();
  const router = useRouter();

  const onBack = () => {
    router.push(`/account/salon/${shop_id}/marketing`);
  };

  const onFinish = async (values: SmsCouponFormValues) => {
    console.log(values);
  };

  return (
    <div
      id="create-email-campaign-page"
      className="p-6 bg-primary-bg-0 flex flex-col"
    >
      <PageHeader
        title="Citron Organic Nail Lounge Salon"
        subtitle="Marketing"
        className="flex pl-0 !pt-0 ml-0"
        onBack={onBack}
      />
      <Form
        form={form}
        onFinish={onFinish}
        initialValues={{
          imageOption: "default",
          couponCode: generateRandomNumberCode(10),
          discountValue: 10,
          discountType: "PERCENT",
          title: null,
          message: "",
          titleCoupon: "Title coupon",
          subtitleCoupon: "SubTitle coupon",
          textCoupon: `+ For your next visit only\n+ Valid from Monday - Thursdays\n+ Can not combine with any other offers`,
        }}
      >
        <Card title="Create Email Campaign">
          <div className="flex gap-4">
            <div className="flex flex-1 flex-col">
              <Form.Item
                name="title"
                rules={[{ required: true, message: "Please enter title" }]}
              >
                <Input required label="Title" placeholder="Please enter" />
              </Form.Item>
              <div className="flex flex-col">
                <Label text="Send Time" required />
                <Form.Item
                  name="sendTime"
                  rules={[
                    {
                      required: true,
                      message: "Please select the send time!",
                    },
                  ]}
                  noStyle
                >
                  <DatePicker
                    format="MM-DD-YYYY"
                    placeholder="MM-DD-YYYY"
                    inputReadOnly
                    showToday={false}
                    className={classDatePickerCustom}
                  />
                </Form.Item>
              </div>
            </div>
            <div className="flex flex-1 flex-col">
              <Label text="Message" />
              <Form.Item name="message">
                <ReactQuill
                  bounds="#create-email-campaign-page"
                  style={editorStyle}
                  modules={{ toolbar: toolbarOptions }}
                />
              </Form.Item>
            </div>
          </div>
          <CampaignSendCoupon form={form} />
          <CampaignCustomerTableToolBar />
          <CampaignCustomerTable data={mockCustomerData} />
          <div className="flex justify-end gap-4">
            <Button type="reset">Cancel</Button>
            <Button primary type="submit">
              Create Email Campaign
            </Button>
          </div>
        </Card>
      </Form>
    </div>
  );
}
