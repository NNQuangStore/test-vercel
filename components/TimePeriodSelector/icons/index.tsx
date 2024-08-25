import { get } from "lodash";
import set from "lodash/set";
import React, { FC, SVGProps as RNSvgProps } from "react";
import CloseIcon from "./closeIcon";
import CalendarIcon from "./calendarIcon";

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  closeIcon: CloseIcon,
  calendarIcon: CalendarIcon,
};

type IResult = {
  [key in keyof typeof dataIcons]: FC;
};
const mappingIcons = () => {
  const result = {};
  for (const [key, value] of Object.entries(dataIcons)) {
    // @ts-ignore
    set(result, [key], getIcon(value));
  }
  return result as IResult;
};

const icons = mappingIcons();
export type ITypeIconTimePeriod = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconTimePeriod;
}
type IconForTimePeriodProps = Props;
const IconForTimePeriod: FC<IconForTimePeriodProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForTimePeriod;
