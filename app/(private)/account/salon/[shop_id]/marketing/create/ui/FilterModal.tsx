'use client';

import { Form, FormInstance, Modal } from 'antd';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { CAMPAIGN_GROUP_TYPE, groupCampaignOptions } from '../../services/customerFilterConstant';
import Button from '@/components/Button';
import RadioGroup from '@/components/RadioGroup';
import Radio from '@/components/RadioGroup/Radio';
import FilterOptions from './FilterOptions';
type Props = {
  formFilter?: FormInstance<any>;
};

export type FilterModalRef = {
  open: (data: string[]) => void;
  close: () => void;
};

const FilterModal = forwardRef<FilterModalRef, Props>(({ formFilter }, ref) => {
  const [form] = Form.useForm();
  const [showModal, setShowModal] = useState(false);

  const onOpen = (data: string[]) => {
    setShowModal(true);
    if (!data?.length || data.includes('ALL_CUSTOMER')) {
      const fields = { filterRadioGroup: 'ALL_CUSTOMER' };
      form.setFieldsValue(fields);
      return;
    } else {
      const fields = {
        filterRadioGroup: 'ALL_CUSTOMER',
        notVisitedTimePeriod: data.filter((item) => item.includes('HAVE_NOT_VISITED_IN'))?.[0],
        visitedWithinTimePeriod: data.filter((item) => item.includes('VISITED_WITHIN'))?.[0],
        reviewStars: data.filter((item) => item.includes('REVIEW_GROUP')),
        visitCount: data.filter((item) => item.includes('NUMBER_OF_VISIT')),
        avgSpend: data.filter((item) => item.includes('AVG_VISIT')),
        rewardStatus: data.filter((item) => item.includes('REWARD_GROUP')),
        birthdayMonth: data.filter((item) => item.includes('BIRTHDAY_MONTH')),
      };
      form.setFieldsValue(fields);
    }
  };

  useImperativeHandle(ref, () => ({
    open: (data: string[]) => {
      onOpen(data);
    },
    close: () => {
      setShowModal(false);
    },
  }));

  const convertFilterRadioGroupToCampaignName = (filterName: string) => {
    switch (filterName) {
      case CAMPAIGN_GROUP_TYPE.HAVE_NOT_VISITED_IN:
        return 'notVisitedTimePeriod';
      case CAMPAIGN_GROUP_TYPE.VISITED_WITHIN:
        return 'visitedWithinTimePeriod';
      case CAMPAIGN_GROUP_TYPE.REVIEW_GROUP:
        return 'reviewStars';
      case CAMPAIGN_GROUP_TYPE.NUMBER_OF_VISIT:
        return 'visitCount';
      case CAMPAIGN_GROUP_TYPE.AVG_VISIT:
        return 'avgSpend';
      case CAMPAIGN_GROUP_TYPE.REWARD_GROUP:
        return 'rewardStatus';
      case CAMPAIGN_GROUP_TYPE.BIRTHDAY_MONTH:
        return 'birthdayMonth';
      default:
        return '';
    }
  };

  const onSearch = (values: any) => {
    const { filterRadioGroup, ...filterValues } = values;
    if (filterRadioGroup === CAMPAIGN_GROUP_TYPE.ALL_CUSTOMER) {
      formFilter?.setFieldsValue({ filterCustomerGroup: ['ALL_CUSTOMER'] });
      setShowModal(false);
      return;
    }
    const filterName = convertFilterRadioGroupToCampaignName(filterRadioGroup);
    const filterValue = filterValues[filterName];
    const newData = Array.isArray(filterValue) ? filterValue : [filterValue];
    formFilter?.setFieldsValue({ filterCustomerGroup: newData });
    setShowModal(false);
  };

  const onCancel = () => {
    setShowModal(false);
  };

  return (
    <Modal title='Filter Customers' open={showModal} onCancel={onCancel} width={900} footer={null} destroyOnClose centered>
      <Form layout='vertical' form={form} onFinish={onSearch}>
        <Form.Item name='filterRadioGroup'>
          <RadioGroup className='w-full'>
            <div className='grid grid-cols-4 gap-4'>
              {groupCampaignOptions.map((option) => (
                <Radio label={option.label} key={option.value} value={option.value} />
              ))}
            </div>
          </RadioGroup>
        </Form.Item>

        <Form.Item shouldUpdate noStyle>
          {({ getFieldValue }) => {
            const filterType = getFieldValue('filterRadioGroup');
            if (!filterType || filterType === CAMPAIGN_GROUP_TYPE.ALL_CUSTOMER) {
              return null;
            }

            const filterName = convertFilterRadioGroupToCampaignName(filterType);
            return <FilterOptions type={filterType} name={filterName} />;
          }}
        </Form.Item>

        <div className='flex justify-between gap-2 mt-4'>
          <div className='w-full'>
            <Button className='w-full' onClick={onCancel}>
              Close
            </Button>
          </div>
          <div className='w-full'>
            <Button className='w-full' primary type='submit'>
              Done
            </Button>
          </div>
        </div>
      </Form>
    </Modal>
  );
});

FilterModal.displayName = 'FilterModal';

export default FilterModal;
