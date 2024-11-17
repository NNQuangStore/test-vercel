import dynamic from "next/dynamic";
const PageUI = dynamic(() => import('./page.ui'), { ssr: false });
export default function Page() {
  return <PageUI />
}
