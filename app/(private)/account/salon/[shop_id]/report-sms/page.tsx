import dynamic from 'next/dynamic';
const ReportSmsPage = dynamic(() => import('./page.ui'), {
  loading: () => <p>loading</p>,
  ssr: false,
});
export default function Page() {
  return <ReportSmsPage />;
}
