import { get } from "lodash";
import set from "lodash/set";
import React, { FC, SVGProps as RNSvgProps } from "react";
import { TabsIconProps } from "./type";
import TabMail from "./tabMail";
import TabSms from "./tabSms";
import TabHoliday from "./tabHoliday";
import TabAutoSend from "./tabAutoSend";
import TabReminderBooking from "./tabReminderBooking";
import TabSettingReminderBooking from "./tabSettingReminderBooking";
import TabProductsAttached from "./tabProductsAttached";

export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  tabMail: TabMail,
  tabSms: TabSms,
  tabHoliday: TabHoliday,
  tabAutoSend: TabAutoSend,
  tabReminderBooking: TabReminderBooking,
  tabSettingReminderBooking: TabSettingReminderBooking,
  tabProductsAttached: TabProductsAttached,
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
export type ITypeIconTabs = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconTabs;
}
type IconForTabsProps = Props & TabsIconProps;
const IconForTabs: FC<IconForTabsProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForTabs;
