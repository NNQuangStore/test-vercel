import { get } from 'lodash';
import set from 'lodash/set';
import React, { FC, SVGProps as RNSvgProps } from 'react';
import { DatePickerIconProps } from './type';
import Calendar from './calendar';

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  calendar: Calendar,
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
export type ITypeIconDatePicker = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconDatePicker;
}
type IconForDatePickerProps = Props & DatePickerIconProps;
const IconForDatePicker: FC<IconForDatePickerProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForDatePicker;
