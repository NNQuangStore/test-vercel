import CheckBox from "@/components/CheckBox";
import PasswordInput from "@/components/Input/PasswordInput";
import Select from "@/components/Select";
import Switch from "@/components/Switch";
import { useState } from "react";

const ChangePassword = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openSendOtp, setOpenSendOtp] = useState(false);

  const handleOpenPasswordForm = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      setOpenSendOtp(false);
    }
  };

  const handleOpenSendOtp = (open: boolean) => {
    setOpenSendOtp(open);
  };

  return (
    <div className="flex flex-col gap-4">
      <CheckBox
        checked={isOpen}
        label="CHANGE PASSWORD"
        labelGap={"2"}
        onChange={handleOpenPasswordForm}
      />
      {isOpen && (
        <>
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 sm:col-span-1">
              <PasswordInput
                required
                label="Password"
                name={"password"}
                placeholder="Please enter"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <PasswordInput
                required
                label="Retype Password"
                name={"new_password"}
                placeholder="Please enter"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 sm:col-span-1">
              <div className="h-full flex items-center">
                <Switch
                  label="TWO-FACTOR AUTHENTICATION (2FA)"
                  onChange={handleOpenSendOtp}
                />
              </div>
            </div>
            {openSendOtp && (
              <div className="col-span-2 sm:col-span-1">
                <Select
                  label="Send A Message Via"
                  placeholder="Phone Number"
                  name={"otp_num"}
                />
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default ChangePassword;
