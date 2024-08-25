export default function Loading() {
  return <LoadingLayout />;
}

export const LoadingLayout = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-primary-bg-0">
      <div className="flex flex-col items-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-primary-5"></div>
        <p className="text-primary-5 text-lg font-semibold mt-4">Loading...</p>
      </div>
    </div>
  );
};
