import IconStoryboard from "@/assets/icons/icons.storyboard";
import ButtonStoryboard from "@/components/Button/button.storyboard";
import CheckboxStoryboard from "@/components/CheckBox/checkbox.storyboard";
import InputStoryboard from "@/components/Input/input.storyboard";
import RadioStoryboard from "@/components/RadioGroup/radio.storyboard";
import SwitchStoryboard from "@/components/Switch/switch.storyboard";
import TableStoryboard from "@/components/Table/table.storyboard";
import SelectStoryboard from "@/components/Select/select.storyboard";
import ModalStoryBoard from "@/components/Modal/modal.storyboard";
import TimePeriodSelectorStoryboard from "@/components/TimePeriodSelector/timePeriodSelector.storyboard";
import DatePickerStoryboard from "@/components/DatePicker/datePicker.storyboard";

export default function Page() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-4xl font-bold">storyboard UI</p>
      <TimePeriodSelectorStoryboard />
      <ModalStoryBoard />
      <IconStoryboard />
      <ButtonStoryboard />
      <CheckboxStoryboard />
      <RadioStoryboard />
      <SwitchStoryboard />
      <TableStoryboard />
      <SelectStoryboard />
      <InputStoryboard />
      <DatePickerStoryboard />
    </div>
  );
}
