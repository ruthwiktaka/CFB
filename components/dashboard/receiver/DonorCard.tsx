interface DonorCardProps {
  name: string;
  bloodGroup: string;
  lastDonation?: string;
  rating?: number;
}

export default function DonorCard({ name, bloodGroup, lastDonation = "—", rating = 4.5 }: DonorCardProps) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-between">
      <div>
        <h4 className="text-sm font-semibold text-gray-800">{name}</h4>
        <p className="text-xs text-gray-500">Last donation: {lastDonation}</p>
        <p className="text-xs text-gray-500">Rating: {rating}★</p>
      </div>
      <div className="text-right">
        <span className="inline-block rounded-full bg-red-100 text-red-700 text-xs px-3 py-1">{bloodGroup}</span>
        <div className="mt-2 space-x-2">
          <button className="px-3 py-1 rounded-md text-sm border">View</button>
          <button className="px-3 py-1 rounded-md text-sm bg-red-600 text-white">Request</button>
        </div>
      </div>
    </div>
  );
}



