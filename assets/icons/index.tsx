import set from "lodash/set";
import { FC, SVGProps as RNSvgProps } from "react";
import close from "./close";
import arrowLeftBackpage from "./arrowLeftBackpage";
import arrowDown from "./arrowDown";
import addIcon from "./addIcon";
import largeAccountIcon from "./largeAccountIcon";
import increaseIcon from "./increaseIcon";
import decreaseIcon from "./decreaseIcon";
import redCirclePerson from "./redCirclePerson";
import eyeShow from "./eyeShow";
import onlineICon from "./onlineICon";
import instoreIcon from "./instoreIcon";
import OnlineICon from "./onlineICon";
import calendarIcon from "./calendarIcon";
import calendarCustomerIcon from "./calendarCustomerIcon";
import CalendarIcon from "./calendarIcon";
import CalendarCustomerIcon from "./calendarCustomerIcon";
import GiftCardIcon from "./giftCardIcon";
import giftCardIcon from "./giftCardIcon";
import adminMobileIcon from "./adminMobileIcon";
import AdminMobileIcon from "./adminMobileIcon";
import IcPlay from "./icPlay";
import IcPhone from "./icPhone";
import IcEmail from "./icEmail";
import IcGroup from "./icGroup";
import IcCopy from "./icCopy";
import IcAccount from "./icAccount";

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  close,
  arrowLeftBackpage,
  arrowDown,
  addIcon,
  largeAccountIcon,
  increaseIcon,
  decreaseIcon,
  redCirclePerson,
  eyeShow,
  onlineICon,
  onlineIConSecondary: () => <OnlineICon fill="#007185" />,
  instoreIcon,
  calendarIcon,
  calendarIconSecondary: () => <CalendarIcon fill="#007185" />,
  calendarCustomerIcon,
  calendarCustomerIconSecondary: () => <CalendarCustomerIcon fill="#007185" />,
  giftCardIcon,
  giftCardIconSecondary: () => <GiftCardIcon fill="#007185" />,
  adminMobileIcon,
  adminMobileIconSecondary: () => <AdminMobileIcon fill="#007185" />,
  play: IcPlay,
  phone: IcPhone,
  email: IcEmail,
  group: IcGroup,
  copy: IcCopy,
  account: IcAccount,
};

type IResult = {
  [key in keyof typeof dataIcons]: FC;
};
const mappingIcons = () => {
  const result = {};
  for (const [key, value] of Object.entries(dataIcons)) {
    set(result, [key], getIcon(value));
  }
  return result as IResult;
};

const icons = mappingIcons();
export type ITypeIcon = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIcon;
}
const Icon: FC<Props> = ({ type, ...props }) => {
  return icons[type](props);
};

export default Icon;
