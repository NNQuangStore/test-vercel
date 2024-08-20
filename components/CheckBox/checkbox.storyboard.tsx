import React from 'react'
import CheckBox from '.';

const CheckboxStoryboard = () => {
  return (
    <div className='border-4 border-dotted'>
      <div className='text-[24px] font-semibold'>CheckBox</div>
      <div>
        <div className='flex flex-wrap gap-1'>
          <CheckBox checked />
          <CheckBox />
          <CheckBox indeterminate />
        </div>
      </div>
      <div>
        <div className='flex flex-wrap gap-1'>
          <CheckBox checked label='checkbox' />
          <CheckBox label='checkbox' />
          <CheckBox indeterminate label='checkbox' />
        </div>
      </div>
    </div>
  )
}

export default CheckboxStoryboard;
