interface DonationItem {
  date: string;
  location: string;
  bloodGroup: string;
  recipient: string;
}

const mockHistory: DonationItem[] = [
  { date: "2024-07-12", location: "City Hospital", bloodGroup: "O+", recipient: "Patient A" },
  { date: "2024-05-10", location: "Community Center", bloodGroup: "O+", recipient: "Patient B" },
  { date: "2024-03-01", location: "Red Cross", bloodGroup: "O+", recipient: "Patient C" },
  { date: "2023-12-15", location: "Uni Clinic", bloodGroup: "O+", recipient: "Patient D" },
  { date: "2023-10-01", location: "City Hospital", bloodGroup: "O+", recipient: "Patient E" },
];

export default function DonationHistory() {
  return (
    <div className="bg-white rounded-lg shadow p-5">
      <h3 className="text-lg font-semibold text-gray-800">Donation History</h3>
      <ul className="mt-4 space-y-4">
        {mockHistory.map((d, idx) => (
          <li key={idx} className="relative pl-6">
            <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-red-600" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-medium text-gray-800">{d.location}</p>
                <p className="text-xs text-gray-500">Recipient: {d.recipient}</p>
              </div>
              <div className="text-right">
                <span className="inline-block rounded-full bg-red-100 text-red-700 text-xs px-3 py-1 mr-2">{d.bloodGroup}</span>
                <span className="text-xs text-gray-500">{new Date(d.date).toLocaleDateString()}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}



