import { get } from "lodash";
import set from "lodash/set";
import { FC, SVGProps as RNSvgProps } from "react";
import deleteIcon from "./delete";
import edit from "./edit";
import Password from "./password";
import plus from "./plus";
import Show from "./show";
import { ButtonIconProps } from "./type";
import SMS from "./sms";
import Copy from "./copy";
import Report from "./report";
import DeleteGray from "./deleteGray";
import Search from "./search";
import DeleteWhite from "./deleteWhite";
import GroupPeople from "./groupPeople";
import Export from "./export";
import Import from "./import";
import Download from "./download";
import Lock from "./lock";
import BackPage from "./backpage";
import Setting from "./setting";
import EditWhite from "./editWhite";
import DeleteSM from "./deleteSM";
import Reset from "./reset";
import ExtendSMS from "./extend-sms";
import Close from "./close";
import Publish from "./publish";
import Calendar from "./calendar";
import FilterIcon from "./filterIcon";
import SettingCallerIdIcon from "./settingCallerIdIcon";
  
export type SVGprops = RNSvgProps<any>;
// eslint-disable-next-line
const getIcon = (IconComponent: FC<SVGprops>) => (props: SVGprops) =>
  <IconComponent {...props} />;

export const dataIcons = {
  plus,
  edit,
  editWhite: EditWhite,
  show: Show,
  delete: deleteIcon,
  deleteGray: DeleteGray,
  deleteWhite: DeleteWhite,
  deleteSM: DeleteSM,
  password: Password,
  sms: SMS,
  extendSms: ExtendSMS,
  copy: Copy,
  copySecondary: () => <Copy fill="#05BBA5" />,
  report: Report,
  search: Search,
  groupPeople: GroupPeople,
  export: Export,
  import: Import,
  download: Download,
  lock: Lock,
  backPage: BackPage,
  backPageWhite: () => <BackPage fill="#fff" />,
  setting: Setting,
  reset: Reset,
  close: Close,
  publish: Publish,
  calendar: Calendar,
  filterIcon: FilterIcon,
  settingCallerId: SettingCallerIdIcon,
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
export type ITypeIconButton = keyof typeof icons;

interface Props extends SVGprops {
  type: ITypeIconButton;
}
type IconForButtonProps = Props & ButtonIconProps;
const IconForButton: FC<IconForButtonProps> = ({ type, ...props }) => {
  // eslint-disable-next-line
  return get(icons, [type], () => undefined)(props);
};

export default IconForButton;
