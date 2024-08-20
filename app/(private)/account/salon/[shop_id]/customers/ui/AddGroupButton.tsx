import { useState } from "react";
import Button from "@/components/Button";
import CheckBox from "@/components/CheckBox";
import Modal from "@/components/Modal";
import { Form } from "antd";
import AddAnotherCustomer from "./AddAnotherCustomer";
import { flatten } from "lodash";

const AddGroupButton = () => {
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const handleFinish = (data: any) => {
    console.log("data", data);
  };

  const handleGetNewCustomer = (value?: string) => {
    console.log("new customer", value);
  };

  return (
    <div>
      <Button onClick={showModal} icon="groupPeople" outline>
        Choose to Add Group
      </Button>
      <Modal
        open={isModalOpen}
        destroyOnClose={true}
        width={900}
        onClose={handleCancel}
      >
        {/* <Spin spinning={createHooks.pending}> */}
        <Form
          form={form}
          onFinish={handleFinish}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-6 ">
            <div className="text-text-5 font-medium text-2xl">Add Group</div>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                <Form.Item valuePropName="checked" noStyle name={"VIP_Member"}>
                  <CheckBox labelGap={6} label="VIP Member" />
                </Form.Item>
                <Form.Item valuePropName="checked" noStyle name={"Senior"}>
                  <CheckBox labelGap={6} label="Senior" />
                </Form.Item>
                <Form.Item valuePropName="checked" noStyle name={"Birthday"}>
                  <CheckBox labelGap={6} label="Birthday" />
                </Form.Item>
                <Form.Item valuePropName="checked" noStyle name={"Business"}>
                  <CheckBox labelGap={6} label="Business" />
                </Form.Item>
                <Form.Item valuePropName="checked" noStyle name={"New Member"}>
                  <CheckBox labelGap={6} label="New Member" />
                </Form.Item>
                <Form.Item valuePropName="checked" noStyle name={"Student"}>
                  <CheckBox labelGap={6} label="Student" />
                </Form.Item>
                <Form.Item valuePropName="checked" noStyle name={"Reminder"}>
                  <CheckBox labelGap={6} label="Reminder" />
                </Form.Item>
              </div>
              <AddAnotherCustomer onSubmit={handleGetNewCustomer} />
            </div>
          </div>
          <div>
            <Form.Item noStyle shouldUpdate>
              {({ getFieldsError }) => {
                const errors = getFieldsError();
                const error = flatten(errors.map((o) => o.errors))?.length;
                return (
                  <Button
                    // disabled={createHooks.pending || error > 0}
                    disabled={error > 0}
                    primary
                    fullWidth
                    onClick={() => form.submit()}
                  >
                    Add
                  </Button>
                );
              }}
            </Form.Item>
          </div>
        </Form>
        {/* </Spin> */}
      </Modal>
    </div>
  );
};

export default AddGroupButton;
