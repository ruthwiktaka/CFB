import { mockDonors } from "@/lib/mockData";

export default function DonorManagement() {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Donor Management</h3>
      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Active</span>
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Blood Group</span>
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Recent Donation</span>
        <span className="px-2 py-1 rounded bg-gray-100">Filter: Rating</span>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2 pr-4">Name</th>
              <th className="py-2 pr-4">Group</th>
              <th className="py-2 pr-4">Active</th>
              <th className="py-2 pr-4">Last Donation</th>
              <th className="py-2 pr-4">Rating</th>
            </tr>
          </thead>
          <tbody>
            {mockDonors.map((d) => (
              <tr key={d.id} className="border-t">
                <td className="py-2 pr-4">{d.name}</td>
                <td className="py-2 pr-4">{d.bloodGroup}</td>
                <td className="py-2 pr-4">{d.active ? "Yes" : "No"}</td>
                <td className="py-2 pr-4">{d.lastDonationDays ?? "—"} days</td>
                <td className="py-2 pr-4">{d.rating ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



