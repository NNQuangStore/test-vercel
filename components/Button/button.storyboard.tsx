import React from 'react'
import Icon, { dataIcons } from './icons';
import Button from '.';
import IconButtonStoryboard from './icons/icons.storyboard';

const ButtonStoryboard = () => {
  return (
    <div className='border-4 border-dotted'>
      <div className='text-[24px] font-semibold'>Buttons</div>
      <IconButtonStoryboard />
      <div className="flex flex-col gap-2">
        <div>
          <div className='text-[16px] font-semibold'>Default</div>
          <div className='flex flex-wrap gap-1'>
            <Button>Button</Button>
            <Button disabled>Disabled</Button>
            <Button outline>Outline</Button>
            <Button outline disabled>Outline Disabled</Button>
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Icon button</div>
          <div className='flex flex-wrap gap-1'>
            <Button icon='plus'></Button>
            <Button icon='plus' disabled />
            <Button icon='plus' outline />
            <Button icon='plus' outline disabled />
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>With Icons</div>
          <div className='flex flex-wrap gap-1'>
            <Button icon='plus'>Button</Button>
            <Button disabled icon='plus'>Disabled</Button>
            <Button outline icon='plus'>Outline</Button>
            <Button outline disabled icon='plus'>Outline Disabled</Button>
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Primary</div>
          <div className='flex flex-wrap gap-1'>
            <Button primary icon='plus'>Button</Button>
            <Button primary disabled icon='plus'>Disabled</Button>
            <Button primary outline icon='plus'>Outline</Button>
            <Button primary outline disabled icon='plus'>Outline Disabled</Button>
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Secondary</div>
          <div className='flex flex-wrap gap-1'>
            <Button secondary icon='plus'>Button</Button>
            <Button secondary disabled icon='plus'>Disabled</Button>
            <Button secondary outline icon='plus'>Outline</Button>
            <Button secondary outline disabled icon='plus'>Outline Disabled</Button>
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Ghost</div>
          <div className='flex flex-wrap gap-1'>
            <Button ghost icon='plus'>Button</Button>
            <Button ghost disabled icon='plus'>Disabled</Button>
            <Button ghost icon='edit' />
            <Button ghost disabled icon='edit' />
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Danger</div>
          <div className='flex flex-wrap gap-1'>
            <Button danger icon='plus'>Button</Button>
            <Button danger disabled icon='plus'>Disabled</Button>
            <Button danger icon='edit' />
            <Button danger disabled icon='edit' />
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Success</div>
          <div className='flex flex-wrap gap-1'>
            <Button success icon='plus'>Button</Button>
            <Button success disabled icon='plus'>Disabled</Button>
            <Button success icon='edit' />
            <Button success disabled icon='edit' />
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Neutral</div>
          <div className='flex flex-wrap gap-1'>
            <Button neutral icon='plus'>Button</Button>
            <Button neutral disabled icon='plus'>Disabled</Button>
            <Button neutral icon='edit' />
            <Button neutral disabled icon='edit' />
          </div>
        </div>
        <div>
          <div className='text-[16px] font-semibold'>Purple</div>
          <div className='flex flex-wrap gap-1'>
            <Button purple icon='plus'>Button</Button>
            <Button purple disabled icon='plus'>Disabled</Button>
            <Button purple icon='edit' />
            <Button purple disabled icon='edit' />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ButtonStoryboard;
