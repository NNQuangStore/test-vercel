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
import { IApiCreateCampaign, useCreateCampaign } from "../../services/createCampaign";
import CampaignCustomerTable, { CustomerInfo } from "../ui/campaign-customer-table";
import CampaignCustomerTableToolBar, { TYPE_HANDLER_CUSTOMER } from "../ui/campaign-customer-table-toolbar";
import Label from "../ui/label";
import SendCouponInput from "../ui/SendCouponInput";
import { set } from "lodash";
import { ICustomersByGroupParams } from "../../../customers/services/getCustomersByGroup";
import moment from "moment";
import dayjs from 'dayjs';
import CheckBox from "@/components/CheckBox";

const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";

export interface SmsCouponFormValues {
  title: string;
  message: string;
  sendTime: Dayjs;
  customers: CustomerInfo[];
  sendCoupon: boolean;
  couponId: number;
  typeGroup: TYPE_HANDLER_CUSTOMER;
  sendNow: boolean;
}
const yesterday = dayjs().subtract(1, "day");

export default function Page() {
  const [form] = Form.useForm<SmsCouponFormValues>();
  const [formFilter] = Form.useForm();
  const { shop_id = "" } = useParams();
  const salonContext = useSalonContext();
  const createCouponRef = useModalCreateCoupon();

  const shopId = shop_id as string;
  const router = useRouter();
  const createHooks = useCreateCampaign(shopId);
  const { data: couponRes = [], mutate: mutateCoupons } = useGetListCouponByType(shopId, 'MARKETING');
  const coupons = useMemo(() => couponRes.map(o => ({ label: o.couponName, value: o.id })), [couponRes]);
  const onBack = () => {
    router.push(`/account/salon/${shop_id}/marketing?tab=sms-campaign`);
  };

  const onFinish = async (values: SmsCouponFormValues) => {
    const filter = {};
    Object.entries(formFilter.getFieldsValue()).map(([key, value]) => {
      if (value !== undefined && value !== 'all')
        set(filter, key, value);
    });

    const filterCus: ICustomersByGroupParams = { ...filter };
    const max = filterCus.toDate;
    const min = filterCus.fromDate;
    if (max) {
      set(filterCus, 'fromDate', moment().subtract(max, 'week').format('YYYY-MM-DD'));
    }
    if (min) {
      set(filterCus, 'toDate', moment().subtract(min, 'week').format('YYYY-MM-DD'));
    }
    if (!filterCus.size) {
      delete filterCus.size;
      delete filterCus.page;
    }

    const body: IApiCreateCampaign = {
      couponId: values.sendCoupon ? values.couponId : 0,
      customers: values.typeGroup === TYPE_HANDLER_CUSTOMER.ALL ? [] : values.customers.map(o => ({
        email: o.email,
        name: o.name,
        phone: o.phone,
      })),
      sendAllCustomer: values.typeGroup === TYPE_HANDLER_CUSTOMER.ALL,
      message: values.message,
      title: values.title,
      type: 'SMS',
      filter: filterCus,
      sendTime: values.sendTime.format("MM-DD-YYYY"),
      sendNow: values.sendNow,
    };
    setPageLoading(true);
    try {
      const res = await createHooks.call(body);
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
        subtitle="Create SMS Campaign"
        className="flex pl-0 !pt-0 ml-0"
        onBack={onBack}
      />
      <Form
        form={form}
        onFinish={onFinish}
        initialValues={{ typeGroup: TYPE_HANDLER_CUSTOMER.ALL, sendNow: true, sendTime: dayjs().add(5, 'minute') }}
      >
        <Card title="Create SMS Campaign">
          <div className="flex flex-col gap-4">
            <div className="flex gap-4">
              <div className='flex flex-1 flex-col gap-2'>
                <p className={labelStyle}>Title</p>
                <Input required name="title" requiredMessage="Please enter title" placeholder="Please enter" />
              </div>
              <div className='flex flex-1 flex-col gap-2'>
                <div className='flex flex-col'>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between">
                      <p className={labelStyle}>Send Time</p>
                      <Form.Item noStyle name={'sendNow'} valuePropName='checked'>
                        <CheckBox label='Send now' />
                      </Form.Item>
                    </div>
                    <Form.Item noStyle shouldUpdate>
                      {({ getFieldValue }) => {
                        const sendNow = getFieldValue('sendNow');
                        return (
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
                              format="MM-DD-YYYY hh:mm A"
                              placeholder="MM-DD-YYYY"
                              inputReadOnly
                              disabled={sendNow}
                              showTime
                              disabledDate={(current) => current.isBefore(yesterday)}
                              showToday={false}
                              className={classDatePickerCustom}
                            />
                          </Form.Item>
                        )
                      }}
                    </Form.Item>
                  </div>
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
                    { label: "Customer name", value: "${customerName}" },
                    { label: "Business name", value: "${businessName}" },
                    { label: "Link coupon", value: "${linkCoupon}" },
                    { label: "Link booking", value: "${linkBooking}" },
                    { label: "Link reminder", value: "${linkReminder}" },
                  ]}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <Form.Item name={'customers'} noStyle><CampaignCustomerTableToolBar shopId={shopId} formFilter={formFilter} /></Form.Item>
            <Form.Item name={'customers'} noStyle><CampaignCustomerTable /></Form.Item>

          </div>
          <div className="flex justify-end gap-4">
            <Button type="button" onClick={onBack} >Back</Button>
            <Button type="button" neutral onClick={() => form.resetFields()} >Reset</Button>
            <Button primary type="submit">
              Create SMS Campaign
            </Button>
          </div>
        </Card>
      </Form>
      <ModalCreateCoupon ref={createCouponRef} type="MARKETING" mutate={mutateCoupons} />
    </div>
  );
}
