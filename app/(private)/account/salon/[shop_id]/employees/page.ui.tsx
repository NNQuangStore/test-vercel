"use client";
import Button from "@/components/Button";
import { PageHeader } from "@/components/Header/page-header";
import { useParams, useRouter } from "next/navigation";
import { useSalonContext } from "../../services/useDetailContext";
import EmployeeTable from "./ui/EmployeeTable";
import NewEmployee from "./ui/NewEmployee";

export default function Page() {
  const router = useRouter();
  const salonContext = useSalonContext();
  const { shop_id = "" } = useParams<{ shop_id: string }>();
  const onBack = () => router.push(`/account/salon/${shop_id}`);

  return (
    <div className="bg-primary-bg-0">
      <PageHeader
        title={(salonContext.data?.companyName || '') + " Salon"}
        subtitle="Employees"
        onBack={onBack}
        rightConponent={
          <div className="flex gap-6 flex-wrap pr-5">
            <Button icon="export" secondary>
              Export
            </Button>
            <NewEmployee shopId={shop_id} />
          </div>
        }
      />
      <div className="mx-5 px-4 py-2 bg-neutral-1">
        <EmployeeTable shopId={shop_id} />
      </div>
    </div>
  );
}
