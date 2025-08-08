import DonorOverview from "@/components/dashboard/donor/DonorOverview";
import DonationHistory from "@/components/dashboard/donor/DonationHistory";
import RequestInbox from "@/components/dashboard/donor/RequestInbox";

export default function DonorDashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Donor Dashboard</h1>
        <p className="text-gray-600 mt-1 sm:mt-2 text-sm">Overview, stats and quick actions for donors.</p>
      </div>

      <DonorOverview />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <DonationHistory />
        <RequestInbox />
      </div>
    </div>
  );
}


