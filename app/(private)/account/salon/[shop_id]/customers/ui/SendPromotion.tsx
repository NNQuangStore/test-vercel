import Button from "@/components/Button";
import CheckBox from "@/components/CheckBox";
import Modal from "@/components/Modal";
import { Form } from "antd";
import { flatten } from "lodash";
import { useState } from "react";

const SendPromotion = () => {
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
    setIsModalOpen(false);
  };

  return (
    <div>
      <Button onClick={showModal} icon="plus" outline>
        Choose To Send Promotion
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
            <div className="text-text-5 font-medium text-2xl">
              Send Promotion
            </div>
            <div className="flex flex-col gap-4">
              <div>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr>
                        <th className="px-2 py-[18px] w-auto" />
                        <th className="px-2 py-[18px] border-b-2 border-gray-300 text-left">
                          PROMOTION TITLE
                        </th>
                        <th className="px-2 py-[18px] border-b-2 border-gray-300 text-left">
                          TYPE
                        </th>
                        <th className="px-2 py-[18px] border-b-2 border-gray-300 text-left">
                          PROMOTION
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-gray-100">
                        <td className="px-2 py-[18px] border-b border-gray-300 w-5">
                          <Form.Item
                            valuePropName="checked"
                            noStyle
                            name={"gift_card"}
                          >
                            <CheckBox />
                          </Form.Item>
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          Buy Gift Card get 30% OFF
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          Gift Card
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          30%
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="px-2 py-[18px] border-b border-gray-300 w-5">
                          <Form.Item
                            valuePropName="checked"
                            noStyle
                            name={"sale_off"}
                          >
                            <CheckBox />
                          </Form.Item>
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          Get VIP Sale Off 10%
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          VIP
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          10%
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="px-2 py-[18px] border-b border-gray-300 w-5">
                          <Form.Item
                            valuePropName="checked"
                            noStyle
                            name={"appointment"}
                          >
                            <CheckBox />
                          </Form.Item>
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          Book Appointment Online get $10 Off
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          Appointment
                        </td>
                        <td className="px-2 py-[18px] border-b border-gray-300 w-fit">
                          10%
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-100">
                        <td className="px-2 pmax-y-w-5">
                          <Form.Item
                            valuePropName="checked"
                            noStyle
                            name={"share_link"}
                          >
                            <CheckBox />
                          </Form.Item>
                        </td>
                        <td className="px-2 py-[18px]">
                          Share link get 50% Off
                        </td>
                        <td className="px-2 py-[18px]">Sharing</td>
                        <td className="px-2 py-[18px]">50%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="max-w-60">
                <Button icon="plus" secondary outline ghost>
                  Add Another Promotion
                </Button>
              </div>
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
                    Send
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
export default SendPromotion;
