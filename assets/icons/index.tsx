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
