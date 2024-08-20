'use client'
import { useState } from 'react';
import { RadioChangeEvent } from 'antd';
import Switch from '.';


const SwitchStoryboard = () => {
  const [value, setValue] = useState(false);


  return (
    <div className='border-4 border-dotted'>
      <div className='text-[24px] font-semibold'>Switch</div>
      <div className="flex flex-col gap-1">
        <div className='flex flex-wrap gap-1'>
          <Switch value />
          <Switch />
          <Switch value={true} labelOn={'ON'} labelOff={'OFF'} />
          <Switch value={value} onChange={setValue} labelOn={'ON'} labelOff={'OFF'} />
        </div>
      </div>
    </div>
  )
}

export default SwitchStoryboard;
