export default function LoadingPage() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-6">
        <div className="relative h-24 w-24">
          <div className="absolute inset-0 animate-spin rounded-full border-4 border-b-primary border-l-secondary border-r-secondary border-t-primary"></div>
        </div>
      </div>
    </div>
  );
}
