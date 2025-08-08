import StatsCard from "@/components/dashboard/StatsCard";

export default function DonorOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard title="Total Donations" value={12} subtitle="All-time" />
      <StatsCard title="Requests Received" value={3} subtitle="Pending" />
      <StatsCard title="Next Eligible" value="14 days" subtitle="Countdown" />
      <StatsCard title="Impact Score" value={96} subtitle="Mock metric" />
    </div>
  );
}



