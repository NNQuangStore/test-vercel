import Switch from '@/components/Switch';
import { DatePicker, Form } from 'antd';
import { labelStyle } from '@/components/Input/styles';
import AreaInputSuggest from '@/components/Input/AreaSuggestionInput';
import SendCouponInput from '../HolidayTab/SendCouponInput';
import { useMemo } from 'react';
import { useGetListCouponByType } from '../../../coupons/services/getListCouponByType';
import { IAllAutoMarketingItem } from '../../services/getAllAutoMarketing';
import { get } from 'lodash';
import NumberInput from '@/components/Input/NumberInput';
import CurrencyInput from '@/components/Input/CurrencyInput';
import ModalCreateCoupon, { useModalCreateCoupon } from '../../../coupons/ui/modal-create-coupon';


const AUTO_MARKETING_CONTENT_SETS = {
  'BIRTHDAY': {
    title: 'BIRTHDAY WISHES',
    valueName: 'Send In Advance',
    valueType: 'day',
  },
  'NO_VISIT': {
    title: 'CUSTOMER WHO HAVE NOT RETURNED',
    valueName: 'The Day Have Not Returned Yet',
    valueType: 'day',
  },
  'BEST_AMOUNT': {
    title: 'AMOUNT SPENT',
    valueName: 'Amount Spent',
    valueType: 'money',
  },
  'BEST_POINT': {
    title: 'NUMBER OF POINT ACHIEVED',
    valueName: 'Number Of Points Achieved',
    valueType: 'point',
  },
};

type Props = {
  shopId?: string;
  value?: IAllAutoMarketingItem;
  name?: any;
};

const AutoMarketingItem = ({ name, value, shopId = '' }: Props) => {
  const { data: couponRes = [], mutate: mutateCoupon } = useGetListCouponByType(shopId, value?.autoSmsType || '');
  const coupons = useMemo(() => couponRes.map(o => ({ label: o.couponName, value: o.id })), [couponRes, value?.autoSmsType]);
  const { title, valueName, valueType } = get(AUTO_MARKETING_CONTENT_SETS, value?.autoSmsType || '', {}) as { title: string, valueName: string, valueType: string };
  const createCouponRef = useModalCreateCoupon();

  const handleCreateNewCoupon = (changeCoupon: (value: string) => void) => {
    createCouponRef.current?.open(res => {
      if (!res.id) return;
      changeCoupon(res.id);
    })
  };

  return (
    <>
      <div className='flex flex-col gap-4 border border-border-3 rounded-[5px] overflow-hidden'>
        <div className="px-4 flex bg-primary-bg-2 h-[56px] items-center">
          <p className='flex-1 text-lg font-semibold uppercase'>{title || '--'}</p>
          <div className='flex items-center gap-6'>
            <Form.Item noStyle name={[name, 'status']}>
              <StatusField />
            </Form.Item>
            {ArrowIcon}
          </div>
        </div>

        <div className='px-4 flex flex-col gap-4'>
          <Form.Item noStyle name={[name, 'isSentCoupon']}>
            <SendCouponInput name={name} options={coupons} onCreateCoupon={handleCreateNewCoupon} />
          </Form.Item>
          <div className='flex flex-col gap-2'>
            <p className={labelStyle}>{valueName}</p>
            <Form.Item noStyle name={[name, 'preSentSmsDay']}>
              <InputValue type={valueType} />
            </Form.Item>
          </div>
          <div className='flex flex-col gap-2'>
            <p className={labelStyle}>Maximum Sms</p>
            <Form.Item noStyle name={[name, 'maximumSms']}>
              <NumberInput placeholder='Maximum Sms' />
            </Form.Item>
          </div>
          <div className='flex flex-col gap-2'>
            <p className={labelStyle}>Message</p>
            <Form.Item noStyle name={[name, 'contentSms']}>
              <AreaInputSuggest suggestions={[
                { label: "Customer name", value: "${customerName}" },
                { label: "Business name", value: "${businessName}" },
                { label: "Link coupon", value: "${linkCoupon}" },
                { label: "Link booking", value: "${linkBooking}" },
                { label: "Link reminder", value: "${linkReminder}" },
              ]}
              />
            </Form.Item>
          </div>
          <div />
        </div>
      </div>
      <ModalCreateCoupon ref={createCouponRef} type={value?.autoSmsType || ''} mutate={mutateCoupon} />
    </>
  )
}

export default AutoMarketingItem;

const ArrowIcon = <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path d="M24 20L16 12L8 20" stroke="#858F9B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>;

const InputValue = ({ value, onChange, type }: { value?: any, onChange?: (value: any) => void, type?: string; }) => {
  switch (type) {
    case 'day':
      return <NumberInput value={value} onChange={onChange} placeholder='0 day' suffix=' day' />;
    case 'money':
      return <CurrencyInput value={value} onChange={onChange} placeholder='$0.00' />;
    case 'point':
      return <CurrencyInput value={value} onChange={onChange} placeholder='0 point' />;
    default:
      return null;
  }
};

const StatusField = ({ value, onChange = () => undefined }: { value?: number, onChange?: (value: number) => void }) => {
  return (
    <Switch value={!!value} onChange={val => onChange(!!val ? 1 : 0)} label='Active' className='flex-row-reverse' />
  )
}
