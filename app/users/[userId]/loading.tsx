export default function LoadingUsers() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold bg-gray-200 animate-pulse rounded-md h-10 w-3/4"></h1>
      <div className="mt-6 space-y-3">
        <p className="text-lg bg-gray-200 animate-pulse rounded-md h-6 w-full"></p>
        <p className="text-lg bg-gray-200 animate-pulse rounded-md h-6 w-full"></p>
        <p className="text-lg bg-gray-200 animate-pulse rounded-md h-6 w-5/6"></p>
      </div>
    </main>
  );
}
