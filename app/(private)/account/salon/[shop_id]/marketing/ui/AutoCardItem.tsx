import Icon from "@/assets/icons";
import CheckBox from "@/components/CheckBox";
import Input from "@/components/Input";
import AreaInputSuggest from "@/components/Input/AreaSuggestionInput";
import Select from "@/components/Select";
import { useState } from "react";

const options = [
  {
    value: "halloween_coupon",
    label: "Halloween Coupon",
    couponPrice: "10% OFF",
  },
  {
    value: "birthday_coupon",
    label: "Birthday Coupon",
    couponPrice: "$10 OFF",
  },
  {
    value: "new_year_coupon",
    label: "New Year Coupon",
    couponPrice: "$10 OFF",
  },
];
const AutoCardItem = () => {
  const [openSelect, setOpenSelect] = useState(false);

  const handleOpenSelect = (open: boolean) => {
    setOpenSelect(open);
  };

  const handleCreateNewCoupon = () => {
    setOpenSelect(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <CheckBox label="Send Coupon" />
      <Select
        open={openSelect}
        options={options}
        onDropdownVisibleChange={handleOpenSelect}
        optionRender={(option) => (
          <div className="flex justify-between px-[3px] py-0">
            <div className="text-base">{option.data.label}</div>
            <div className="text-base font-medium">
              {option.data?.couponPrice}
            </div>
          </div>
        )}
        placeholder="Select coupon"
        dropdownRender={(menu) => (
          <>
            {menu}
            <div
              onClick={handleCreateNewCoupon}
              className="bg-neutral-2 px-4 py-[10px] flex items-center gap-2"
            >
              <Icon type="addIcon" />
              <div className="text-primary-4 text-base font-medium">
                Create New Coupon
              </div>
            </div>
          </>
        )}
      />
      <Input label="The Day Have Not Returned Yet" placeholder="0 day" />
      <AreaInputSuggest
        placeholder="Please enter"
        label="Message"
        suggestOptions={[
          "Name",
          "Business name",
          "Service name",
          "Link coupon",
          "Birthday",
        ]}
      />
    </div>
  );
};

export default AutoCardItem;
