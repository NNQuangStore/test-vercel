import dynamic from "next/dynamic";
const PageUI = dynamic(() => import('./page.ui'), {
  loading: () => <p>loading</p>,
  ssr: false,
});
export default function Page() {
  return <PageUI />
}
