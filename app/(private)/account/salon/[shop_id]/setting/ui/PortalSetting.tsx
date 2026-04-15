"use client";
import React, { useEffect, useMemo, useState } from "react";
import { Form } from "antd";
import { useParams } from "next/navigation";
import Button from "@/components/Button";
import Switch from "@/components/Switch";
import { IPortalSetting, useGetAllSettings } from "../services/getAllSettings";
import styled from "styled-components";
import { useUpdateSetting } from "../services/useUpdateSetting";
import { setPageLoading } from "@/components/PageLoading";

type IPortalSettingTitle = 'Appointment' | 'Booking' | 'Gift' | 'Payment' | 'Other';

interface IPortalSettingConfig {
  key: keyof IPortalSetting;
  label: string;
  value: boolean;
}

export default function PortalSetting() {
  const { shop_id = "" } = useParams();
  const [form] = Form.useForm<IPortalSetting>();
  const fetchSettings = useGetAllSettings(shop_id as string);
  const updateSetting = useUpdateSetting(shop_id as string);
  const [initialValues, setInitialValues] = useState<IPortalSetting | null>();

  const settingConfigs: Record<IPortalSettingTitle, IPortalSettingConfig[]> = useMemo(() => {
    setInitialValues(fetchSettings.data);
    return {
      Appointment: [
        {
          key: "verifyPinChangeAppointment",
          label: "Verify Pin Change Appointment",
          value: fetchSettings.data?.verifyPinChangeAppointment || false,
        },
      ],
      Booking: [
        {
          key: "verifyPhoneBooking",
          label: "Verify Phone Booking",
          value: fetchSettings.data?.verifyPhoneBooking || false,
        },
      ],
      Staff: [
        {
          key: "displayVerifyPassClockIn",
          label: "Display Verify Pass Clock In",
          value: fetchSettings.data?.displayVerifyPassClockIn || false,
        },
        {
          key: "enableTicketStaffFiltering",
          label: "Enable Ticket Staff Filtering",
          value: fetchSettings.data?.enableTicketStaffFiltering || false,
        },
      ],
      Gift: [
        {
          key: "enableGiftV2",
          label: "Enable Gift V2",
          value: fetchSettings.data?.enableGiftV2 || false,
        },
      ],
      Payment: [
        {
          key: "localPayment",
          label: "Local Payment",
          value: fetchSettings.data?.localPayment || false,
        },
        {
          key: "showOfferCashPayment",
          label: "Show Offer Cash Payment",
          value: fetchSettings.data?.showOfferCashPayment || false,
        },
      ],
      Other: [
        {
          key: "turnOffBasicSocket",
          label: "Turn Off Basic Socket",
          value: fetchSettings.data?.turnOffBasicSocket || false,
        },
        {
          key: "disableAutoOpenCameraScanner",
          label: "Disable Auto Open Camera Scanner",
          value: fetchSettings.data?.disableAutoOpenCameraScanner || false,
        },
        {
          key: "appV2",
          label: "App V2",
          value: fetchSettings.data?.appV2 || false,
        },
      ],
    };
  }, [fetchSettings.data]);

  useEffect(() => {
    if(!fetchSettings.data) return;

    form.setFieldsValue(fetchSettings.data);
  }, [fetchSettings.data]);

  const onFinish = async (values: IPortalSetting) => {
    setPageLoading(true);
    try {
      await updateSetting.call(values);
    } finally {
      setPageLoading(false);
    }

  };

  return (
    <Form
      form={form}
      layout="vertical"
      initialValues={fetchSettings.data || {}}
      onFinish={onFinish}
    >
      <Container>
        {Object.entries(settingConfigs).map(([title, settings]) => (
          <div key={title}>
            <Title title={title} />
            {settings.map((setting) => (
              <Form.Item
                name={[setting.key]}
                key={setting.key}
              >
                <Switch
                  labelOn={setting.label}
                  labelOff={setting.label}
                />
              </Form.Item>
            ))}
          </div>
        ))}
      </Container>
      <div className="flex justify-end mt-6">
        <div className="w-44 mx-3">
          <Button onClick={() => form.setFieldsValue(initialValues ?? {})} fullWidth type="reset">
            Reset
          </Button>
        </div>
        <div className="w-44">
          <Button primary fullWidth type="submit">
            Save
          </Button>
        </div>
      </div>
    </Form>
  );
}

const Title: React.FC<{ title: string }> = ({ title }) => {
  return <div className="text-text-4 font-semibold my-2">{title}</div>;
};

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
`;


