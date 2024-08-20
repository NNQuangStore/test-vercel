'use client'
import { TablePaginationConfig } from 'antd';
import Table from '.';
import Switch from '../Switch';

const TableStoryboard = () => {

  const handleChange = (pagination: TablePaginationConfig)=>{
    console.log('pagination', pagination);
  }
  
  return (
    <div className='border-4 border-dotted'>
      <div className='text-[24px] font-semibold'>Table</div>
      <div className="flex flex-col gap-1">
        <div className='flex flex-wrap gap-1'>
          <Table
          onChange={handleChange}
          data={[
            { index: 1, shopName: 'Cyndy Lillibridge', email: 'john.jacob@gmail.com', phone: '(209) 555-0104', registerDate: '01-07-2024', salonQuantity: '1', status: 'active', },
            { index: 2, shopName: 'Tyra Dhillon', email: 'john.jacob@gmail.com', phone: '(209) 555-0104', registerDate: '01-07-2024', salonQuantity: '1', status: 'pending', },
            { index: 3, shopName: 'Brittni Lando', email: 'john.jacob@gmail.com', phone: '(209) 555-0104', registerDate: '01-07-2024', salonQuantity: '1', status: 'active', },
            { index: 4, shopName: 'Marielle Wigington', email: 'john.jacob@gmail.com', phone: '(209) 555-0104', registerDate: '01-07-2024', salonQuantity: '1', status: 'pending', },
          ]}
            actions={[
              { type: 'edit' },
              { type: 'delete' },
              { type: 'copy' },
              { type: 'pinCode' },
              { type: 'sms' },
              { type: 'statistics' },
              { type: 'visible' },
            ]}
            columns={[
              { title: 'Order', dataIndex: 'index' },
              { title: 'text-link', dataIndex: 'shopName', className: 'text-link' },
              { title: 'default', dataIndex: 'email' },
              { title: 'text-bold', dataIndex: 'registerDate', className: 'text-bold' },
              { title: 'Salon Quantity', dataIndex: 'salonQuantity' },
              {
                title: 'Tag', render: () => {
                  return <div className="flex flex-wrap gap-1">
                    <div className="tag">default</div>
                    <div className="tag locked">Locked</div>
                    <div className="tag purple">purple</div>
                    <div className="tag blue">blue</div>
                    <div className="tag red">red</div>
                    <div className="tag orange">orange</div>
                  </div>
                }
              },
              {
                title: 'Status', dataIndex: 'status', render(value) {
                  return (
                    <Switch value={value === 'active'} labelOn='Active' labelOff='Pending' />
                  )
                },
              },
            ]} />
        </div>
      </div>
    </div>
  )
}

export default TableStoryboard;
