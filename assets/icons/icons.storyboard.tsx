import React from 'react'
import Icon, { dataIcons } from '.';

const IconStoryboard = () => {
  return (
    <div className='border-4 border-dotted'>
      <div className='text-[24px] font-semibold'>Icons</div>
      <div>
        <div className='flex flex-wrap gap-1'>
          {Object.keys(dataIcons).map((key: any) => (
            <div key={key} className='flex flex-col border items-center p-1 border-neutral-8'>
              <Icon type={key} />
              <div>{key}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default IconStoryboard;
