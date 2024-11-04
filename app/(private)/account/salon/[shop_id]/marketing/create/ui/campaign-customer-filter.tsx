'use client'
import React from 'react'
import { CUSTOMER_GROUP_TYPE } from '../../../customers/services/getCustomersByGroup';
import CurrencyInput from '@/components/Input/CurrencyInput';
import NumberInput from '@/components/Input/NumberInput';
type Props = {
  value?: string;
};
const CampaignCustomerFilter = ({ value }: Props) => {
  if (value === CUSTOMER_GROUP_TYPE.AT_RISK || value === CUSTOMER_GROUP_TYPE.RETURN) {
    return (
      <>
        <div className="p-4 flex flex-col flex-1 gap-2 border-r-[1px] border-border-3">
          <p className="m-0 text-text-6 font-semibold text-base">{value === CUSTOMER_GROUP_TYPE.AT_RISK ? 'Number of week not yet returned' : 'Number of week returned'}</p>
          <div className="flex gap-4">
            <NumberInput className="flex-1" name={['fromDate']} label="From (week)" />
            <NumberInput className="flex-1" name={['toDate']} label="To (week)" />
          </div>
        </div>
      </>
    )
  }
  return (
    <>
      <div className="p-4 flex flex-col flex-1 gap-2 border-r-[1px] border-border-3">
        <p className="m-0 text-text-6 font-semibold text-base">Amount</p>
        <div className="flex gap-4">
          <CurrencyInput className="flex-1" name={['fromAmount']} label="From ($)" />
          <CurrencyInput className="flex-1" name={['toAmount']} label="To ($)" />
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1 gap-2 border-r-[1px] border-border-3">
        <p className="m-0 text-text-6 font-semibold text-base">Point Amount</p>
        <div className="flex gap-4">
          <NumberInput className="flex-1" name={['fromPoint']} label="From (point)" />
          <NumberInput className="flex-1" name={['toPoint']} label="To (point)" />
        </div>
      </div>
    </>
  )
}

export default CampaignCustomerFilter;
