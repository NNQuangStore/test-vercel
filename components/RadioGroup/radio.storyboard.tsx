'use client'
import { useState } from 'react';
import { RadioChangeEvent } from 'antd';
import RadioGroup from '.';
import Radio from './Radio';


const RadioStoryboard = () => {
  const [value, setValue] = useState(1);

  const onChange = (e: RadioChangeEvent) => {
    setValue(e.target.value);
  };

  return (
    <div className='border-4 border-dotted'>
      <div className='text-[24px] font-semibold'>Radio</div>
      <div className="flex flex-col gap-1">
        <div>
          <RadioGroup onChange={onChange} value={value} className='flex flex-wrap gap-1'>
            <Radio value={1} />
            <Radio value={2} />
          </RadioGroup>
        </div>
        <div>
          <div className='flex flex-wrap gap-1'>
            <RadioGroup onChange={onChange} value={value}>
              <Radio value={1} label='Radio' />
              <Radio value={2} label='Radio' />
            </RadioGroup>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RadioStoryboard;
