'use client';

import Button from '@/components/Button';
import { PageHeader } from '@/components/Header/page-header';
import Input from '@/components/Input';
import AreaInputSuggest from '@/components/Input/AreaSuggestionInput';
import { ErrorText } from '@/components/Input/styles';
import { setPageLoading } from '@/components/PageLoading';
import { labelStyle } from '@/components/Select/styles';
import { Card, DatePicker, Form } from 'antd';
import { Dayjs } from 'dayjs';
import { useParams, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { useSalonContext } from '../../../../services/useDetailContext';
import { useGetListCouponByType } from '../../../coupons/services/getListCouponByType';
import ModalCreateCoupon, { useModalCreateCoupon } from '../../../coupons/ui/modal-create-coupon';
import CampaignCustomerTable from '../ui/campaign-customer-table';
import CampaignCustomerTableToolBar, { TYPE_HANDLER_CUSTOMER } from '../ui/campaign-customer-table-toolbar';
import Label from '../ui/label';
import SendCouponInput from '../ui/SendCouponInput';
import dayjs from 'dayjs';
import RadioGroup from '@/components/RadioGroup';
import Radio from '@/components/RadioGroup/Radio';
import { IApiCreateCampaignCustomerItemV2, IApiCreateCampaignV2, useCreateCampaignV2 } from '../../services/createCampaignV2';

const classDatePickerCustom =
  '!w-full !py-[6px] !px-[10px] !rounded-[4px] !border border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom';

export interface SmsCouponFormValues {
  title: string;
  message: string;
  sendTime: Dayjs;
  customers: IApiCreateCampaignCustomerItemV2[];
  sendCoupon: boolean;
  couponId: number;
  typeGroup: TYPE_HANDLER_CUSTOMER;
  sendNow: string;
}
const yesterday = dayjs().subtract(1, 'day');

export default function Page() {
  const [form] = Form.useForm<SmsCouponFormValues>();
  const [formFilter] = Form.useForm();
  const { shop_id = '' } = useParams();
  const salonContext = useSalonContext();
  const createCouponRef = useModalCreateCoupon();
  const shopId = shop_id as string;
  const router = useRouter();
  const createHooksV2 = useCreateCampaignV2(shopId);
  const { data: couponRes = [], mutate: mutateCoupons } = useGetListCouponByType(shopId, 'MARKETING');
  const coupons = useMemo(() => couponRes.map((o) => ({ label: o.couponName, value: o.id })), [couponRes]);
  const onBack = () => {
    router.push(`/account/salon/${shop_id}/marketing?tab=sms-campaign`);
  };

  const onFinish = async (values: SmsCouponFormValues) => {
    const body: IApiCreateCampaignV2 = {
      couponId: values.sendCoupon ? values.couponId : 0,
      customers: values.customers,
      message: values.message,
      title: values.title,
      sendTime: values.sendNow === 'now' ? dayjs().format('MM-DD-YYYY') : values.sendTime.format('MM-DD-YYYY'),
      sendNow: values.sendNow === 'now',
      type: 'SMS',
    };
    setPageLoading(true);
    try {
      const res = await createHooksV2.call(body);
      console.log('res', res);
      if (res) onBack();
    } catch (error) {
    } finally {
      setPageLoading(false);
    }
  };

  const onCreateCoupon = (changeCoupon: (value: string) => void) => {
    createCouponRef.current?.open((res) => {
      if (!res.id) return;
      changeCoupon(res.id);
    });
  };

  return (
    <div className='p-6 bg-primary-bg-0 flex flex-col'>
      <PageHeader title={salonContext.data?.companyName + ' Salon'} subtitle='Create SMS Campaign' className='flex pl-0 !pt-0 ml-0' onBack={onBack} />
      <Form form={form} onFinish={onFinish} initialValues={{ typeGroup: TYPE_HANDLER_CUSTOMER.ALL, sendNow: 'now', sendTime: dayjs().add(5, 'minute') }}>
        <Card title='Create SMS Campaign'>
          <div className='flex flex-col gap-4'>
            <div className='flex gap-4'>
              <div className='flex flex-1 flex-col gap-2'>
                <p className={labelStyle}>Title</p>
                <Input required name='title' requiredMessage='Please enter title' placeholder='Please enter' />
              </div>
              <div className='flex flex-1 flex-col gap-2'>
                <div className='flex flex-col'>
                  <div className='flex flex-col gap-1'>
                    <div className='flex justify-between'>
                      {/* <p className={labelStyle}>Send Time</p> */}
                      <Form.Item noStyle name={'sendNow'}>
                        <RadioGroup>
                          <Radio value={'now'} label='Send now' />
                          <Radio value={'schedule'} label='Schedule' />
                        </RadioGroup>
                      </Form.Item>
                    </div>
                    <Form.Item noStyle shouldUpdate>
                      {({ getFieldValue }) => {
                        const sendNow = getFieldValue('sendNow');
                        return (
                          <Form.Item
                            name='sendTime'
                            rules={[
                              {
                                required: true,
                                message: 'Please select the send time!',
                              },
                            ]}
                            noStyle
                          >
                            <DatePicker
                              format='MM-DD-YYYY hh:mm A'
                              placeholder='MM-DD-YYYY'
                              inputReadOnly
                              disabled={sendNow === 'now'}
                              showTime
                              disabledDate={(current) => current.isBefore(yesterday)}
                              showToday={false}
                              className={classDatePickerCustom}
                            />
                          </Form.Item>
                        );
                      }}
                    </Form.Item>
                  </div>
                  <Form.Item noStyle shouldUpdate>
                    {({ getFieldError }) => {
                      const _error = getFieldError('sendTime');
                      return (
                        !!_error.length && (
                          <div className='flex flex-col gap-1'>
                            {_error.map((o) => (
                              <ErrorText key={o} msg={o} />
                            ))}
                          </div>
                        )
                      );
                    }}
                  </Form.Item>
                </div>
              </div>
              <div className='flex flex-1 flex-col gap-1'>
                <Form.Item noStyle name={'sendCoupon'}>
                  <SendCouponInput options={coupons} onCreateCoupon={onCreateCoupon} />
                </Form.Item>
              </div>
            </div>
            <div className='flex gap-4'>
              <div className='flex flex-1 flex-col'>
                <Label text='Message' />
                <AreaInputSuggest
                  required
                  name='message'
                  requiredMessage='Please enter message!'
                  suggestions={[
                    { label: 'Customer name', value: '${customerName}' },
                    { label: 'Business name', value: '${businessName}' },
                    { label: 'Link coupon', value: '${linkCoupon}' },
                    { label: 'Link booking', value: '${linkBooking}' },
                    { label: 'Link reminder', value: '${linkReminder}' },
                  ]}
                />
              </div>
            </div>
          </div>
          <div className='flex flex-col gap-4'>
            <Form.Item name={'customers'} noStyle>
              <CampaignCustomerTableToolBar shopId={shopId} formFilter={formFilter} />
            </Form.Item>
            <Form.Item name={'customers'} noStyle>
              <CampaignCustomerTable />
            </Form.Item>
          </div>
          <div className='flex justify-end gap-4'>
            <Button type='button' onClick={onBack}>
              Back
            </Button>
            <Button type='button' neutral onClick={() => form.resetFields()}>
              Reset
            </Button>
            <Button primary type='submit'>
              Create SMS Campaign
            </Button>
          </div>
        </Card>
      </Form>
      <ModalCreateCoupon ref={createCouponRef} type='MARKETING' mutate={mutateCoupons} />
    </div>
  );
}
