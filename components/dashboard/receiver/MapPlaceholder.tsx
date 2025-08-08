export default function MapPlaceholder() {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 bg-white p-4">
      <div className="h-64 w-full rounded-md bg-gradient-to-br from-red-50 to-gray-50 grid place-items-center">
        <div className="text-center">
          <p className="text-sm font-semibold text-gray-600">Map Placeholder</p>
          <p className="text-xs text-gray-500">15 km radius from user location (demo)</p>
        </div>
      </div>
    </div>
  );
}



