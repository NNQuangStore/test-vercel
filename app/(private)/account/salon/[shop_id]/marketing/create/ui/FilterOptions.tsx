'use client';

import RadioGroup from '@/components/RadioGroup';
import { avgSpendOptions, CAMPAIGN_GROUP_TYPE, reviewStarsOptions, timePeriodOptions, visitCountOptions, birthdayMonthOptions, rewardStatusOptions } from '../../services/customerFilterConstant';
import { Checkbox, Form } from 'antd';
import Radio from '@/components/RadioGroup/Radio';

const FilterOptions = ({ type, name }: { type: string; name: string }) => {
  const getOptions = () => {
    switch (type) {
      case CAMPAIGN_GROUP_TYPE.HAVE_NOT_VISITED_IN:
      case CAMPAIGN_GROUP_TYPE.VISITED_WITHIN:
        return timePeriodOptions.map((option) => ({
          label: option.label,
          value: option.value,
        }));
      case CAMPAIGN_GROUP_TYPE.REVIEW_GROUP:
        return reviewStarsOptions;
      case CAMPAIGN_GROUP_TYPE.NUMBER_OF_VISIT:
        return visitCountOptions;
      case CAMPAIGN_GROUP_TYPE.AVG_VISIT:
        return avgSpendOptions;
      case CAMPAIGN_GROUP_TYPE.REWARD_GROUP:
        return rewardStatusOptions;
      case CAMPAIGN_GROUP_TYPE.BIRTHDAY_MONTH:
        return birthdayMonthOptions;
      default:
        return [];
    }
  };

  const isRadioGroup = [CAMPAIGN_GROUP_TYPE.HAVE_NOT_VISITED_IN, CAMPAIGN_GROUP_TYPE.VISITED_WITHIN].includes(type as CAMPAIGN_GROUP_TYPE);

  const Component = isRadioGroup ? RadioGroup : Checkbox.Group;
  const options = getOptions().map((option) => ({
    label: option.label,
    value: `${type}_${option.value}`,
  }));

  return (
    <div className='bg-neutral-5 border border-boder-3 rounded-[4px] p-4'>
      <div className='mb-2'>{type.split('_').join(' ')}:</div>
      <Form.Item name={name} noStyle>
        <Component className='w-full'>
          <div className='grid grid-cols-4 gap-4'>
            {options.map((option) => (
              isRadioGroup ? (
                <Radio label={option.label} key={option.value} value={option.value} />
              ) : (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              )
            ))}
          </div>
        </Component>
      </Form.Item>
    </div>
  );
};

export default FilterOptions;
