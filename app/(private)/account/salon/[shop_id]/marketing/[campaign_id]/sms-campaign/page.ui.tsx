"use client";

import Button from "@/components/Button";
import { PageHeader } from "@/components/Header/page-header";
import Input from "@/components/Input";
import AreaInputSuggest from "@/components/Input/AreaSuggestionInput";
import { ErrorText } from "@/components/Input/styles";
import { setPageLoading } from "@/components/PageLoading";
import { labelStyle } from "@/components/Select/styles";
import { Card, DatePicker, Form } from "antd";
import { Dayjs } from "dayjs";
import { useParams, useRouter } from "next/navigation";
import { useMemo } from "react";
import { useSalonContext } from "../../../../services/useDetailContext";
import { useGetListCouponByType } from "../../../coupons/services/getListCouponByType";
import ModalCreateCoupon, { useModalCreateCoupon } from "../../../coupons/ui/modal-create-coupon";
import CampaignCustomerTable, { CustomerInfo } from "../../create/ui/campaign-customer-table";
import CampaignCustomerTableToolBar, { TYPE_HANDLER_CUSTOMER } from "../../create/ui/campaign-customer-table-toolbar";
import Label from "../../create/ui/label";
import SendCouponInput from "../../create/ui/SendCouponInput";
import { IApiUpdateCampaign, useUpdateCampaign } from "../../services/editCampaign";
import { mappingFormValue, useGetDetailCampaign } from "../../services/getDetailCampaign";

const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";

export interface SmsCouponFormValues {
  title: string;
  message: string;
  sendTime: Dayjs;
  customers: CustomerInfo[];
  sendCoupon: boolean;
  couponId: number;
  typeGroup: TYPE_HANDLER_CUSTOMER;
}


export default function Page() {
  const router = useRouter();
  const salonContext = useSalonContext();
  const createCouponRef = useModalCreateCoupon();
  const { shop_id = "", campaign_id = '' } = useParams();

  const [form] = Form.useForm<SmsCouponFormValues>();
  const shopId = shop_id as string;

  const { data: detailRes } = useGetDetailCampaign(shopId, campaign_id as string, form);
  const updateHooks = useUpdateCampaign(shopId);
  const { data: couponRes = [], mutate: mutateCoupons } = useGetListCouponByType(shopId, 'MARKETING');
  const coupons = useMemo(() => couponRes.map(o => ({ label: o.couponName, value: o.id })), [couponRes]);

  const onBack = () => {
    router.push(`/account/salon/${shop_id}/marketing`);
  };

  const onFinish = async (values: SmsCouponFormValues) => {
    const body: IApiUpdateCampaign = {
      campaignId: +campaign_id,
      couponId: values.sendCoupon ? values.couponId : 0,
      customers: values.typeGroup === TYPE_HANDLER_CUSTOMER.ALL ? [] : values.customers.map(o => ({
        email: o.email,
        name: o.name,
        phone: o.phone,
      })),
      sendAllCustomer: values.typeGroup === TYPE_HANDLER_CUSTOMER.ALL,
      message: values.message,
      title: values.title,
      sendTime: values.sendTime.format("MM-DD-YYYY"),
      type: 'SMS',
    };
    setPageLoading(true);
    try {
      const res = await updateHooks.call(body);
      if (res) onBack();
    } catch (error) { }
    finally {
      setPageLoading(false);
    }
  };

  const onCreateCoupon = (changeCoupon: (value: string) => void) => {
    createCouponRef.current?.open(res => {
      if (!res.id) return;
      changeCoupon(res.id);
    })
  };

  return (
    <div className="p-6 bg-primary-bg-0 flex flex-col">
      <PageHeader
        title={salonContext.data?.companyName + " Salon"}
        subtitle="Update SMS Campaign"
        className="flex pl-0 !pt-0 ml-0"
        onBack={onBack}
      />
      <Form
        form={form}
        onFinish={onFinish}
        initialValues={{
          typeGroup: TYPE_HANDLER_CUSTOMER.ALL,
        }}
      >
        <Card title="Create SMS Campaign">
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <div className='flex flex-1 flex-col gap-2'>
                <p className={labelStyle}>Title</p>
                <Input required name="title" requiredMessage="Please enter title" placeholder="Please enter" />
              </div>
              <div className='flex flex-1 flex-col gap-2'>
                <p className={labelStyle}>Send Time</p>
                <div className='flex flex-col'>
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
                  <Form.Item noStyle shouldUpdate>{({ getFieldError }) => {
                    const _error = getFieldError('sendTime');
                    return !!_error.length &&
                      <div className="flex flex-col gap-1">
                        {_error.map(o => <ErrorText key={o} msg={o} />)}
                      </div>
                  }}</Form.Item>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <Form.Item noStyle name={'sendCoupon'}>
                  <SendCouponInput options={coupons} onCreateCoupon={onCreateCoupon} />
                </Form.Item>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-1 flex-col">
                <Label text="Message" />
                <AreaInputSuggest
                  required
                  name="message"
                  requiredMessage="Please enter message!"
                  suggestions={[
                    { label: "Name", value: "$name" },
                    { label: "Business name", value: "$businessName" },
                    { label: "Service name", value: "$serviceName" },
                    { label: "Link coupon", value: "$linkCoupon" },
                    { label: "Birthday", value: "$birthday" },
                  ]}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Form.Item name={'customers'} noStyle><CampaignCustomerTableToolBar edit /></Form.Item>
            <Form.Item name={'customers'} noStyle><CampaignCustomerTable /></Form.Item>

          </div>
          <div className="flex justify-end gap-4">
            <Button type="button" onClick={onBack}>Back</Button>
            <Button type="button" neutral onClick={() => detailRes && form.setFieldsValue(mappingFormValue(detailRes))} >Reset</Button>
            <Button primary type="submit">
              Update SMS Campaign
            </Button>
          </div>
        </Card>
      </Form>
      <ModalCreateCoupon ref={createCouponRef} type="MARKETING" mutate={mutateCoupons} />
    </div>
  );
}
