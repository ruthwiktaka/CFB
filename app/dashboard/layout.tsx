import React from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-80px)] bg-gray-50">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <aside className="lg:col-span-3 order-2 lg:order-1">
            <Sidebar />
          </aside>
          <section className="lg:col-span-9 order-1 lg:order-2">
            <Topbar />
            <div className="mt-4 sm:mt-6">{children}</div>
          </section>
        </div>
      </div>
    </div>
  );
}


