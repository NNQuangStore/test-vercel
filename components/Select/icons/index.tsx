import { get } from 'lodash';
import set from 'lodash/set';
import React, { FC, SVGProps as RNSvgProps } from 'react';
import { SelectIconProps } from './type';
import ArrowUp from './arrowUp';
import ArrowDown from './arrowDown';

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  arrowUp: ArrowUp,
  arrowDown: ArrowDown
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
export type ITypeIconSelect = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconSelect;
}
type IconForSelectProps = Props & SelectIconProps;
const IconForSelect: FC<IconForSelectProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForSelect;
