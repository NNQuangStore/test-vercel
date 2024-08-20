"use client";
import React, { useEffect } from "react";
import { Form, Card, Col, Row, Layout } from "antd";
import { useParams } from "next/navigation";
import SettingHeader from "./ui/setting-header";
import Button from "@/components/Button";
import Switch from "@/components/Switch";
import { Settings } from "./model/types";

export default function Page() {
  const { shop_id = "" } = useParams();
  const [form] = Form.useForm<Settings>();
  const mockupData: Settings = {
    printSettings: {
      activePrintVoidedTicket: false,
      printAfterCheckIn: false,
    },
    appointmentSettings: {
      sendAppointmentReminder: false,
    },
    checkInSettings: {
      showPriceCheckIn: true,
      showPointCustomerCheckIn: false,
      showChooseStaff: true,
    },
    paymentSettings: {
      multiplePayCard: false,
    },
  };
  useEffect(() => {
    form.setFieldsValue(mockupData);
  }, []);

  const onFinish = (values: Settings) => {
    console.log("Received values of form: ", values);
  };

  return (
    <Layout style={{ display: "flex", height: "100vh" }}>
      <div className="p-8 rounded-lg w-full">
        <SettingHeader
          name=" Citron Organic Nail Lounge Salon"
          detail="Setting"
        />
        <Card title="Setting">
          <Form
            form={form}
            layout="vertical"
            initialValues={mockupData}
            onFinish={onFinish}
          >
            <Row gutter={24}>
              <Col span={24} md={12}>
                <Title title="Print" />
                <Row>
                  <Col span={24} xl={12}>
                    <Form.Item
                      name={["printSettings", "activePrintVoidedTicket"]}
                    >
                      <Switch
                        labelOn="Active Print Voided Ticket"
                        labelOff="Active Print Voided Ticket"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24} xl={12}>
                    <Form.Item name={["printSettings", "printAfterCheckIn"]}>
                      <Switch
                        labelOn="Print After Check In"
                        labelOff="Print After Check In"
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
              <Col span={24} md={12}>
                <Title title="Check-in" />
                <Row>
                  <Col span={24} xl={12}>
                    <Form.Item name={["checkInSettings", "showPriceCheckIn"]}>
                      <Switch
                        labelOn="Show Price Check In"
                        labelOff="Show Price Check In"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24} xl={12}>
                    <Form.Item
                      name={["checkInSettings", "showPointCustomerCheckIn"]}
                    >
                      <Switch
                        labelOn="Show Point Customer Check In"
                        labelOff="Show Point Customer Check In"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24} xl={12}>
                    <Form.Item name={["checkInSettings", "showChooseStaff"]}>
                      <Switch
                        labelOn="Show Choose Staff"
                        labelOff="Show Choose Staff"
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
            </Row>
            <Row gutter={24}>
              <Col span={24} md={12}>
                <Title title="Appointment" />
                <Form.Item
                  name={["appointmentSettings", "sendAppointmentReminder"]}
                >
                  <Switch
                    labelOn="Send Appointment Reminder"
                    labelOff="Send Appointment Reminder"
                  />
                </Form.Item>
              </Col>
              <Col span={24} md={12}>
                <Title title="Payment" />
                <Form.Item name={["paymentSettings", "multiplePayCard"]}>
                  <Switch
                    labelOn="Multiple Pay Card"
                    labelOff="Multiple Pay Card"
                  />
                </Form.Item>
              </Col>
            </Row>
            <div className="flex justify-end mt-6">
              <div className="w-44 mx-3">
                <Button fullWidth type="reset">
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
        </Card>
      </div>
    </Layout>
  );
}

const Title: React.FC<{ title: string }> = ({ title }) => {
  return <div className="text-text-4 font-semibold my-2">{title}</div>;
};
