import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { IProductSoldData } from './rb-report-customer-table-list';
import { Form } from 'antd';
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import Image from 'next/image';
import product_click_icon from '@/assets/icons/reminder-booking/product-click.svg';
import sell_gift_card_icon from '@/assets/icons/reminder-booking/sell-gift-card.svg';
import income_icon from '@/assets/icons/reminder-booking/income.svg';
import { formatMoney, formatNumber } from '@/utils/format';
import clsx from 'clsx';

type Ref = {
  open: (data: IProductSoldData) => void;
};
export const useProductSoldModalRef = () => useRef<Ref>(null);
const getDiscount = (amount: number, discountValue: number, discountType: string) => {
  if (discountType === 'PERCENT') return amount * (discountValue / 100);
  return discountValue;
}
const ProductSoldModal = forwardRef<Ref>(({ }, ref) => {
  const [form] = Form.useForm<IProductSoldData>();
  const [visible, setVisible] = useState(false);
  const onClose = () => setVisible(false);
  useImperativeHandle(ref, () => ({
    open(data) {
      form.setFieldsValue(data);
      setVisible(true);
    },
  }))
  return (
    <Modal width={900} title={'Products sold'} open={visible} onClose={onClose}>
      <Form form={form} className="flex flex-col gap-8 mb-[-24px]">
        <div className="flex flex-col gap-6 ">
          <div className="text-text-5 font-medium text-2xl">Products Sold</div>
          <div className="flex items-start gap-4 self-stretch">
            <div className="flex width-[264px] flex-col items-start gap-4 self-stretch">
              <div className="flex h-[32px] items-center gap-2 self-stretch">
                <Image src={product_click_icon} alt='product_click_icon' style={{ width: 24, height: 24 }} />
                <p className="text-[18px] font-poppins font-medium text-[#2D79C4]">
                  <PassValueForm name={'click'} /> clicks on product page
                </p>
              </div>
              <div className="flex h-[32px] items-center gap-2 self-stretch">
                <Image src={sell_gift_card_icon} alt='sell_gift_card_icon' style={{ width: 24, height: 24 }} />
                <p className="text-[18px] font-poppins font-medium text-[#2D79C4]">
                  Sold <PassValueForm name={'soldAmountProducts'} /> products
                </p>
              </div>
              <div className="flex h-[32px] items-center gap-2 self-stretch">
                <Image src={income_icon} alt='income_icon' style={{ width: 24, height: 24 }} />
                <p className="text-[18px] font-poppins font-medium text-[#2D79C4]">
                  <PassValueForm name={'income'} /> income
                </p>
              </div>
            </div>

            <div className="flex p-4 flex-col justify-center items-center gap-2 flex-1 bg-neutral-2">
              <div className="flex flex-col items-start gap-2 self-stretch">
                <p className='text-[14px] text-neutral-7 font-semibold uppercase'>Products</p>
                <PassValueForm name={'products'} render={(products: IProductSoldData['products']) => products.map(o => {
                  const discount = getDiscount(o.price, o.discountValue || 0, o.discountType || '') || 0;
                  const finalValue = o.price - discount;
                  return (
                    <div key={o.productId} className="flex pb-2 items-start gap-2 self-stretch border border-0 border-b-[1px] border-[#C9CDD4]">
                      <Image src={o.imageUrl} alt={o.title} width={80} height={80} style={{ width: 80, height: 80 }} />
                      <div className="flex flex-col items-start gap-2 flex-1">
                        <p className="self-stretch text-text-5 font-poppins text-base not-italic font-medium leading-normal">{o.title}</p>
                        <div className="flex flex-col items-start gap-1 self-stretch">
                          <div className="flex items-center gap-1">
                            <span className={clsx("text-text-4 font-poppins text-sm not-italic font-normal leading-normal", discount && 'line-through')}>{formatMoney(o.price)}</span>
                            {!!discount && <span className="text-text-4 font-poppins text-sm not-italic font-normal leading-normal">{formatMoney(finalValue)}</span>}
                          </div>
                          <div className="flex justify-between items-center self-stretch">
                            <span className="text-text-4 font-poppins text-base not-italic font-normal leading-normal">x {formatNumber(o.amount)}</span>
                            <span className="text-text-4 font-poppins text-base not-italic font-semibold leading-normal">{formatMoney(finalValue * o.amount)}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })} />
              </div>

              <div className="flex flex-col items-start gap-1.5 self-stretch">
                <div className="flex justify-between items-center self-stretch">
                  <span className="text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Time</span>
                  <PassValueForm name={['payment', 'createdDate']} render={val => <div className='text-text-5 text-right font-poppins text-sm not-italic font-normal leading-normal'>{val}</div>} />
                </div>
                <div className="flex justify-between items-center self-stretch">
                  <span className="text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Delivering</span>
                  <PassValueForm name={'address'} render={val => <div className='text-text-5 text-right font-poppins text-sm not-italic font-normal leading-normal'>{val}</div>} />
                </div>
                <div className="flex justify-between items-center self-stretch">
                  <span className="text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Receiver</span>
                  <span className="text-text-5 text-right font-poppins text-sm not-italic font-normal leading-normal">
                    <PassValueForm name={'receiverName'} /> - <PassValueForm name={'receiverPhone'} />
                  </span>
                </div>
                <div className="flex justify-between items-center self-stretch">
                  <span className="text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Arrived</span>
                  <PassValueForm name={'arrivedDate'} render={val => <div className='flex py-0 px-2 justify-center items-center gap-2.5 bg-secondary-2'><span className="text-text-1 text-right font-poppins text-base not-italic font-semibold leading-normal">{val}</span></div>} />
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 self-stretch">
                <div className="flex flex-col items-start gap-1.5 self-stretch">
                  <div className="flex items-start gap-2 self-stretch">
                    <span className="flex-1 text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Tran#</span>
                    <span className="w-[56px] text-text-5 text-right font-poppins text-sm not-italic font-medium leading-normal">
                      <PassValueForm name={['payment', 'trans']} />
                    </span>
                  </div>
                  <div className="flex items-start gap-2 self-stretch">
                    <span className="flex-1 text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Timeline</span>
                    <span className=" text-text-5 text-right font-poppins text-sm not-italic font-medium leading-normal">
                      <PassValueForm name={['payment', 'createdDate']} />
                    </span>
                  </div>
                  <div className="flex items-start gap-2 self-stretch">
                    <span className="flex-1 text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Card Type</span>
                    <span className="text-text-5 text-right font-poppins text-sm not-italic font-medium leading-normal">
                      <PassValueForm name={['payment', 'cardType']} />
                    </span>
                  </div>
                  <div className="flex items-start gap-2 self-stretch">
                    <span className="flex-1 text-text-4 font-poppins text-sm not-italic font-normal leading-normal">AuthCode</span>
                    <span className="text-text-5 text-right font-poppins text-sm not-italic font-medium leading-normal">
                      <PassValueForm name={['payment', 'authCode']} />
                    </span>
                  </div>
                  <div className="flex items-start gap-2 self-stretch">
                    <span className="flex-1 text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Entry Type</span>
                    <span className="text-text-5 text-right font-poppins text-sm not-italic font-medium leading-normal">
                      <PassValueForm name={['payment', 'entryType']} />
                    </span>
                  </div>
                  <div className="flex items-start gap-2 self-stretch">
                    <span className="flex-1 text-text-4 font-poppins text-sm not-italic font-normal leading-normal">Last 4 Card</span>
                    <span className="text-text-5 text-right font-poppins text-sm not-italic font-medium leading-normal">
                      <PassValueForm name={['payment', 'last4Card']} />
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-stretch">
                  <span className="flex-1 text-text-5 font-poppins text-base not-italic font-semibold leading-normal">TOTAL</span>
                  <span className="text-text-5 text-right font-poppins text-base not-italic font-semibold leading-normal">
                    <PassValueForm name={['payment', 'amount']} render={formatMoney} />
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>
        <div>
          <Button primary fullWidth onClick={onClose}>
            OK
          </Button>
        </div>
      </Form>
    </Modal>
  )
});
ProductSoldModal.displayName = 'ProductSoldModal';
export default ProductSoldModal;

const ReceiveValueForm = ({ value, render }: { value?: any, render?: (value: any) => any }) => render ? render(value) : value;
const PassValueForm = ({ name, render }: { name?: any, render?: (value: any) => any }) => <Form.Item noStyle name={name}><ReceiveValueForm render={render} /></Form.Item>;