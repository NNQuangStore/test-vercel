'use client'
import { Radio as AntRadio } from 'antd';
import clsx from 'clsx';
type Props = {
  label?: string;
  value?: any;
  className?: string;
};
const Radio = ({ label, value, className }: Props) => {

  return (

    <AntRadio className={clsx('ant-radio-custom active:shadow-btn-secondary', className)} value={value} >
      <svg className={clsx('checked-icon', !!label && 'mr-1')} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="23" height="23" rx="11.5" fill="white" stroke="#007185" />
        <rect x="6" y="6" width="12" height="12" rx="6" fill="#007185" />
      </svg>
      <svg className={clsx('unchecked-icon', !!label && 'mr-1')} width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.5" y="0.5" width="23" height="23" rx="11.5" fill="white" stroke="#D4D7E4" />
      </svg>
      <span className='text-sm font-medium text-text-5 hover:cursor-pointer'>
        {label}
      </span>
    </AntRadio>
  )
}

export default Radio;