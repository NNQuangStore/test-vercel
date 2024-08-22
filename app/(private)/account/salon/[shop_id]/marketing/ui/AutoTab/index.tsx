import Button from "@/components/Button";
import { Form, Spin } from "antd";
import { useParams } from "next/navigation";
import { IAllAutoMarketingItem, useGetAllAutoMarketing } from "../../services/getAllAutoMarketing";
import AutoMarketingItem from "./Item";
import { useUpdateAutoMarketing } from "../../services/updateAutoMarketing";
import { setPageLoading } from "@/components/PageLoading";
const AutoTab = () => {
  const { shop_id = '' } = useParams();
  const shopId = shop_id as string;
  const [form] = Form.useForm();
  const { isLoading, mutate, data } = useGetAllAutoMarketing(shopId, form);
  const updateHooks = useUpdateAutoMarketing(shopId);

  const onReset = () => {
    form?.setFieldValue('data', data);
  }

  const handleFinish = async (values: { data: IAllAutoMarketingItem[] }) => {
    setPageLoading(true);
    try {
      const newRes = await updateHooks.call(values.data);
      mutate(newRes);
    } catch (error) {
    } finally {
      setPageLoading(false);
    }
  };

  return (
    <Spin spinning={updateHooks.pending || isLoading}>
      <Form form={form} className="flex flex-col gap-10" onFinish={handleFinish}>
        <Form.List name={'data'}>{(fields) => <>
          {
            <div className="grid grid-cols-2 gap-4">
              {fields.map(o => (
                <Form.Item noStyle key={o.key} name={o.name}>
                  <AutoMarketingItem shopId={shopId} name={o.name} />
                </Form.Item>
              ))}
            </div>
          }
        </>}</Form.List>
        <div className="flex gap-6 justify-end">
          <div className="w-[220px]">
            <Button onClick={onReset} fullWidth>Reset</Button>
          </div>
          <div className="w-[220px]">
            <Button fullWidth primary onClick={() => form.submit()}>
              Save
            </Button>
          </div>
        </div>
      </Form>
    </Spin>
  );
};

export default AutoTab;
