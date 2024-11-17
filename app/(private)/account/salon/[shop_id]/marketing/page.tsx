import dynamic from "next/dynamic";
import { LoadingUI } from "@/components/PageLoading";
const MarketingUIPage = dynamic(() => import('./page.ui'), {
  loading: () => <p>loading</p>,
  ssr: false,
});
export default function Page() {
  return <MarketingUIPage />
}
