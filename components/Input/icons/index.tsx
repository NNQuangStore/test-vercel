import { get } from 'lodash';
import set from 'lodash/set';
import React, { FC, SVGProps as RNSvgProps } from 'react';
import Pencil from './pencil';
import { InputIconProps } from './type';
import SearchIcon from './searchIcon';
import EyeIcon from './eyeIcon';
import EyeNoIcon from './eyeNoIcon';

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  pencil: Pencil,
  searchIcon: SearchIcon,
  eyeIcon: EyeIcon,
  eyeNoIcon: EyeNoIcon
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
export type ITypeIconInput = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconInput;
}
type IconForInputProps = Props & InputIconProps;
const IconForInput: FC<IconForInputProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForInput;
