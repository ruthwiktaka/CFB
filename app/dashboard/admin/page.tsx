import AdminOverview from "@/components/dashboard/admin/AdminOverview";
import DonorManagement from "@/components/dashboard/admin/DonorManagement";
import ReceiverManagement from "@/components/dashboard/admin/ReceiverManagement";
import ContentTemplates from "@/components/dashboard/admin/ContentTemplates";
import ToastManager from "@/components/dashboard/admin/ToastManager";
import WhatsAppPlaceholder from "@/components/dashboard/admin/WhatsAppPlaceholder";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1 sm:mt-2 text-sm">Analytics, management tools, and content controls.</p>
      </div>

      <AdminOverview />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <DonorManagement />
        <ReceiverManagement />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <ContentTemplates />
        <ToastManager />
      </div>

      <WhatsAppPlaceholder />
    </div>
  );
}


