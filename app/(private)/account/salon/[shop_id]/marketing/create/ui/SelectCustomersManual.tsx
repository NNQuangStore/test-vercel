import React, { useState, useMemo } from 'react';
import Input from '@/components/Input';
import { debounce } from 'lodash';
import { Spin } from 'antd';
import { cn } from '@/lib/utils';
import { ICustomerManualItem, useGetCustomersManual } from '../../services/getCustomersManual';
import Button from '@/components/Button';
import { formatPhoneNumber } from '@/utils/format';
import { CustomerInfo } from './campaign-customer-table';
import dayjs from 'dayjs';

interface SelectCustomersManualProps {
  shopId?: string;
  onSubmit?: (value: CustomerInfo[]) => void;
  value?: CustomerInfo[];
}

const SelectCustomersManual = ({ shopId, onSubmit, value }: SelectCustomersManualProps) => {
  const [customers, setCustomers] = useState<ICustomerManualItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fetchList = useGetCustomersManual(shopId);
  const [selectedCustomers, setSelectedCustomers] = useState<ICustomerManualItem[]>([]);
  const [searchValue, setSearchValue] = useState('');
  const handleSearch = async (text: string) => {
    try {
      setIsLoading(true);
      const data = await fetchList.call({ keyword: text });
      setCustomers(data || []);
    } catch (error) {
      setCustomers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (customer: ICustomerManualItem) => {
    const isSelected = selectedCustomers.some((selected) => selected.id === customer.id);
    if (isSelected) {
      setSelectedCustomers(selectedCustomers.filter((selected) => selected.id !== customer.id));
    } else {
      setSelectedCustomers([...selectedCustomers, customer]);
    }
  };
  const debouncedSearch = useMemo(() => debounce(handleSearch, 500), []);

  const onAdd = () => {
    const dataConvert = selectedCustomers.map((o) => {
      return {
        key: o.id,
        name: o.name,
        phone: formatPhoneNumber(o.phone),
        email: o.email,
        point: o.point || 0,
        dob: dayjs(o.birthday).format('MM-DD'),
        lastTimeVisit: dayjs(o.lastDateVisit).format('MM-DD-YYYY HH:mm'),
        spent: 0,
      };
    });
    const dataFilterDuplicate = dataConvert.filter((o) => !value?.some((current: CustomerInfo) => current.key === o.key));
    const dataSubmit = [...(value || []), ...dataFilterDuplicate];
    onSubmit?.(dataSubmit);
    setSelectedCustomers([]);
    setCustomers([]);
    setSearchValue('');
  };

  return (
    <Spin spinning={isLoading}>
      <div className='relative'>
        <div className='flex gap-1'>
          <div className='w-full'>
            <Input
              suffixIcon='searchIcon'
              placeholder='Customer phone/name'
              value={searchValue}
              onChange={(text) => {
                setSearchValue(text || '');
                debouncedSearch(text || '');
              }}
            />
          </div>
          <Button onClick={onAdd} primary>
            Add New Customer
          </Button>
        </div>
        {customers.length > 0 && (
          <div className='mt-2 rounded-md border border-gray-200 p-3 flex flex-col gap-3 max-h-[300px] overflow-y-auto'>
            {customers.map((customer) => {
              const isSelected = selectedCustomers.some((selected) => selected.id === customer.id);
              return (
                <div
                  key={customer.id} //
                  onClick={() => handleSelect(customer)}
                  className={cn('px-4 py-2 cursor-pointer rounded-md hover:bg-gray-100', isSelected && 'bg-blue-100 font-bold hover:bg-blue-200')}
                >
                  <div className='font-medium'>{customer.name}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Spin>
  );
};

export default SelectCustomersManual;
