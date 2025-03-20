import IcBirthday from '@/assets/icons/acount-salon/icBirthday';
import IcCalendar from '@/assets/icons/acount-salon/icCalendar';
import IcCash from '@/assets/icons/acount-salon/icCash';
import IcCoupon from '@/assets/icons/acount-salon/IcCoupon';
import IcCreditCard from '@/assets/icons/acount-salon/icCreditCard';
import IcDollar from '@/assets/icons/acount-salon/icDollar';
import IcGiftCard from '@/assets/icons/acount-salon/icGiftCard';
import IcLoyalty from '@/assets/icons/acount-salon/icLoyalty';
import IcMoney from '@/assets/icons/acount-salon/icMoney';
import IcPayment from '@/assets/icons/acount-salon/icPayment';
import IcReview from '@/assets/icons/acount-salon/icReview';
import IcSms from '@/assets/icons/acount-salon/icSms';
import IcThreeDots from '@/assets/icons/acount-salon/icThreeDots';
import IcTicket from '@/assets/icons/acount-salon/icTicket';
import IcTotalBill from '@/assets/icons/acount-salon/icTotalBill';

export interface SalonIconProps {
  fill?: string;
}

const SalonIcon = {
  IcBirthday,
  IcPayment: (props: SalonIconProps) => <IcPayment fill={props.fill} />,
  IcReview,
  IcSms: (props: SalonIconProps) => <IcSms fill={props.fill} />,
  IcThreeDots,
  IcCalendar,
  IcCoupon: (props: SalonIconProps) => <IcCoupon fill={props.fill} />,
  IcTicket,
  IcMoney: (props: SalonIconProps) => <IcMoney fill={props.fill} />,
  IcCreditCard,
  IcCash,
  IcGiftCard,
  IcLoyalty,
  IcTotalBill,
  IcDollar,
};

export default SalonIcon;
