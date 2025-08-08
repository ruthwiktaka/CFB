import StatsCard from "@/components/dashboard/StatsCard";

export default function AdminOverview() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard title="Total Donors" value={1280} subtitle="Mock KPI" />
      <StatsCard title="Active Requests" value={42} subtitle="Live (demo)" />
      <StatsCard title="Success Rate" value="87%" subtitle="Last 30 days" />
      <StatsCard title="Avg Response" value="3.2h" subtitle="Last 30 days" />
    </div>
  );
}



