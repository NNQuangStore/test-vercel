import React from 'react'
import Icon, { dataIcons } from '.';

const IconButtonStoryboard = () => {
  return (
    <>
      <div className='text-[16px] font-semibold'>Icons</div>
      <div>
        <div className='flex flex-wrap gap-1'>
          {Object.keys(dataIcons).map((key: any) => (
            <div key={key} className='flex flex-col border items-center p-1 border-neutral-8'>
              <Icon outline type={key} />
              <div>{key}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default IconButtonStoryboard;
