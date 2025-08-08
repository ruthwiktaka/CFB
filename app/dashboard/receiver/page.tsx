import ReceiverRequestForm from "@/components/dashboard/receiver/ReceiverRequestForm";
import MapPlaceholder from "@/components/dashboard/receiver/MapPlaceholder";
import DonorCard from "@/components/dashboard/receiver/DonorCard";

export default function ReceiverDashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Receiver Dashboard</h1>
        <p className="text-gray-600 mt-1 sm:mt-2 text-sm">Manage requests, find donors, and track progress.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <ReceiverRequestForm />
        <MapPlaceholder />
      </div>

      <div className="space-y-3">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800">Available Donors (demo)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          <DonorCard name="John Smith" bloodGroup="O+" lastDonation="30 days ago" rating={4.8} />
          <DonorCard name="Sarah Johnson" bloodGroup="A+" lastDonation="45 days ago" rating={4.6} />
          <DonorCard name="Michael Brown" bloodGroup="B+" lastDonation="20 days ago" rating={4.7} />
          <DonorCard name="Emily Davis" bloodGroup="AB+" lastDonation="60 days ago" rating={4.9} />
        </div>
      </div>
    </div>
  );
}


