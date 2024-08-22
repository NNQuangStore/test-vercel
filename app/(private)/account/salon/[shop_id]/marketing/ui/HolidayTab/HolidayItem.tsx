import Switch from '@/components/Switch';
import { DatePicker, Form } from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import { Dayjs } from 'dayjs';
import { IApiUpdateAutoHolidayBodyItem } from '../../services/updateAutoHoliday';
import SendCouponInput from './SendCouponInput';
import { labelStyle } from '@/components/Input/styles';
import AreaInputSuggest from '@/components/Input/AreaSuggestionInput';
import moment from 'moment';
const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";
export interface IUIMarketingHolidayItem extends Omit<IApiUpdateAutoHolidayBodyItem, 'sendTime'> {
  sendTime: Dayjs;
  name: string;
  startTime: Dayjs;
  sendCoupon: boolean;
};

type Props = {
  value?: IUIMarketingHolidayItem;
  name?: any;
  coupons: DefaultOptionType[];
  onCreateCoupon: (onChange: (couponId: string) => void) => void;
};

const HolidayItem = ({ name, value, coupons = [], onCreateCoupon }: Props) => {
  return (
    <div className='flex flex-col gap-4 border border-border-3 rounded-[5px] overflow-hidden'>
      <div className="px-4 flex bg-primary-bg-2 h-[56px] items-center">
        <p className='flex-1 text-lg font-semibold uppercase'>{value?.name || '--'} <span className='flex-1 text-[14px] text-text-4 font-semibold uppercase'>({value?.startTime?.format('MMM Do') || ''})</span></p>
        <div className='flex items-center gap-6'>
          <Form.Item noStyle name={[name, 'active']}>
            <Switch label='Active' className='flex-row-reverse' />
          </Form.Item>
          {ArrowIcon}
        </div>
      </div>

      <div className='px-4 flex flex-col gap-4'>
        <Form.Item name={'id'} noStyle><input hidden /></Form.Item>
        <Form.Item noStyle name={[name, 'sendCoupon']}>
          <SendCouponInput name={name} options={coupons} onCreateCoupon={onCreateCoupon} />
        </Form.Item>
        <div className='flex flex-col gap-2'>
          <p className={labelStyle}>Send Time</p>
          <Form.Item noStyle name={[name, 'sendTime']}>
            <DatePicker
              format="MM-DD-YYYY"
              placeholder="MM-DD-YYYY"
              inputReadOnly
              showToday={false}
              className={classDatePickerCustom}
            />
          </Form.Item>
        </div>
        <div className='flex flex-col gap-2'>
          <p className={labelStyle}>Message</p>
          <Form.Item noStyle name={[name, 'content']}>
            <AreaInputSuggest suggestions={[
              { label: "Name", value: '$name' },
              { label: "Business name", value: '$businessName' },
              { label: "Service name", value: '$serviceName' },
              { label: "Link coupon", value: '$linkCoupon' },
              { label: "Birthday", value: '$birthday' },
            ]} />
          </Form.Item>
        </div>
        <div />
      </div>
    </div>
  )
}

export default HolidayItem;

const ArrowIcon = <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <path d="M24 20L16 12L8 20" stroke="#858F9B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>;
