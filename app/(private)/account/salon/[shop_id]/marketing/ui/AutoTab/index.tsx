import Button from "@/components/Button";
import CollapseSwitch from "../CollapseSwitch";
import AutoCardItem from "../AutoCardItem";
import { useParams } from "next/navigation";
import { useGetAllAutoHoliday } from "../../services/getAllAutoHoliday";
import { Form } from "antd";
import { useUpdateAutoMarketing } from "../../services/updateAutoMarketing";
import { useGetAllAutoMarketing } from "../../services/getAllAutoMarketing";

const AutoTab = () => {
  const { shop_id = '' } = useParams();
  const shopId = shop_id as string;
  const [form] = Form.useForm();
  const { data: response = [] } = useGetAllAutoMarketing(shopId);

  return (
    <div className="flex flex-col gap-10">
      <div className="md:block lg:flex gap-6">
        .
        <div className="w-full flex flex-col gap-6">
          <div>
            <CollapseSwitch title="BIRTHDAY WISHES">
              <AutoCardItem />
            </CollapseSwitch>
          </div>
          <div>
            <CollapseSwitch title="amount spent">
              <AutoCardItem />
            </CollapseSwitch>
          </div>
        </div>
        <div className="w-full flex flex-col gap-6">
          <div>
            <CollapseSwitch title="CUSTOMER WHO HAVE NOT RETURNED">
              <AutoCardItem />
            </CollapseSwitch>
          </div>
          <div>
            <CollapseSwitch title="number of poits achieved">
              <AutoCardItem />
            </CollapseSwitch>
          </div>
        </div>
      </div>

      <div className="flex gap-6 justify-end">
        <div className="w-[220px]">
          <Button fullWidth>Reset</Button>
        </div>
        <div className="w-[220px]">
          <Button fullWidth primary>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AutoTab;
