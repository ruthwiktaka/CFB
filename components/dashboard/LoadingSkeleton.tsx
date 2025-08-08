export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-2">
      <div className="h-6 bg-gray-200 rounded"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
    </div>
  );
}



