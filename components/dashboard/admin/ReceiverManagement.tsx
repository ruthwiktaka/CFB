import { mockReceivers } from "@/lib/mockData";

export default function ReceiverManagement() {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Receiver Management</h3>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Asked for donation</span>
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Success</span>
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Activity</span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Group</th>
              <th className="py-2 pr-4">Asked</th>
              <th className="py-2 pr-4">Success</th>
              <th className="py-2 pr-4">Last Activity</th>
            </tr>
          </thead>
          <tbody>
            {mockReceivers.map((r) => (
              <tr key={r.id} className="border-t">
                <td className="py-2 pr-4">{r.name}</td>
                <td className="py-2 pr-4">{r.bloodGroup}</td>
                <td className="py-2 pr-4">{r.requested ? "Yes" : "No"}</td>
                <td className="py-2 pr-4">{r.success ? "Yes" : "No"}</td>
                <td className="py-2 pr-4">{r.lastActivityDays ?? "—"} days</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



