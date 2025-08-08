export default function Topbar() {
  return (
    <div className="bg-white rounded-lg shadow px-3 sm:px-4 py-3 flex items-center justify-between">
      <div>
        <h2 className="text-base sm:text-lg font-semibold text-gray-800">Dashboard</h2>
        <p className="text-[11px] sm:text-xs text-gray-500">Frontend demo — mock data only</p>
      </div>
      <div className="flex items-center gap-2">
        <button className="rounded-md bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm px-2 sm:px-3 py-2">Quick Action</button>
      </div>
    </div>
  );
}


