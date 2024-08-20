import CheckBox from '@/components/CheckBox';
import Select from '@/components/Select';
import { Form, FormInstance } from 'antd';
import { DefaultOptionType } from 'antd/es/select';
import React, { useState } from 'react'

const dropDownRender = (menu: React.ReactElement, onCreateCoupon: () => void) => {
  return <div className='flex flex-col'>
    {menu}
    <button className='flex items-center gap-2 py-[13px] px-[12px] bg-neutral-2' type='button' onClick={onCreateCoupon}>
      {icon}
      <span className='text-[#2D79C4] font-medium'>
        Create New Coupon
      </span>
    </button>
  </div>
};

type Props = {
  name?: any;
  value?: boolean;
  onChange?: (value?: boolean) => void;
  options?: DefaultOptionType[];
  onCreateCoupon: (onChange: (couponId: string) => void) => void;
};
const SendCouponInput = ({ name, options = [], value, onCreateCoupon }: Props) => {
  return (
    <>
      <Form.Item noStyle name={[name, 'sendCoupon']} valuePropName='checked'>
        <CheckBox label='Send Coupon' />
      </Form.Item>
      <Form.Item name={[name, 'couponId']} noStyle>
        <SelectCoupon active={value} options={options} onCreateCoupon={onCreateCoupon} />
      </Form.Item>
    </>
  )
}

export default SendCouponInput;

const SelectCoupon = ({ active, value, onChange = () => undefined, options, onCreateCoupon }: { active?: boolean, value?: string, onChange?: (value: string) => void, options?: DefaultOptionType[]; onCreateCoupon: (onChange: (value: string) => void) => void }) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(false);
    onCreateCoupon(onChange);
  };

  return (
    <Select
      open={open}
      onDropdownVisibleChange={setOpen}
      value={value} onChange={onChange}
      placeholder='Select Coupon'
      disabled={!active}
      options={options}
      dropdownRender={(menu) => dropDownRender(menu, handleOpen)}
    />
  )
}

const icon = <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 4.5C12.4142 4.5 12.75 4.83579 12.75 5.25V18.75C12.75 19.1642 12.4142 19.5 12 19.5C11.5858 19.5 11.25 19.1642 11.25 18.75V5.25C11.25 4.83579 11.5858 4.5 12 4.5Z" fill="#2D79C4" />
  <path fill-rule="evenodd" clip-rule="evenodd" d="M4.5 12C4.5 11.5858 4.83579 11.25 5.25 11.25H18.75C19.1642 11.25 19.5 11.5858 19.5 12C19.5 12.4142 19.1642 12.75 18.75 12.75H5.25C4.83579 12.75 4.5 12.4142 4.5 12Z" fill="#2D79C4" />
</svg>;