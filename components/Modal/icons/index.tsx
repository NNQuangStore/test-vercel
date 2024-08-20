import { get } from 'lodash';
import set from 'lodash/set';
import React, { FC, SVGProps as RNSvgProps } from 'react';
import { ModalIconProps } from './type';
import WarningIcon from './warningIcon';
import CloseModalIcon from './closeModalIcon';

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  warning: WarningIcon,
  close: CloseModalIcon,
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
export type ITypeIconModal = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconModal;
}
type IconForModalProps = Props & ModalIconProps;
const IconForModal: FC<IconForModalProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForModal;
