// File: app/components/pages/AdminDashboardPage.js

import { useState, useEffect } from "react";
import TeamManagement from "./TeamManagement";
import MaintenanceTemplatePage from "./MaintenanceTemplatePage";
import ActivityLogManagement from "./ActivityLogManagement"; // Impor komponen baru

const StatCard = ({ title, value, icon }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="flex items-center">
      <div className="flex-shrink-0 bg-blue-500 rounded-md h-12 w-12 flex items-center justify-center">
        {icon}
      </div>
      <div className="ml-5 w-0 flex-1">
        <dl>
          <dt className="text-sm font-medium text-gray-500 truncate">
            {title}
          </dt>
          <dd className="text-3xl font-bold text-gray-900">{value}</dd>
        </dl>
      </div>
    </div>
  </div>
);
const ActivityTab = ({ data, isLoading }) => {
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Aktivitas Terbaru
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Waktu
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Alat Digunakan
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nama Pelanggan
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Output
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {isLoading ? (
              <tr>
                <td colSpan="4" className="text-center py-4">
                  Memuat...
                </td>
              </tr>
            ) : (
              data.recentLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(log.timestamp)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {log.toolUsed}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {log.customerName || "-"}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {log.generatedOutput}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default function AdminDashboardPage({ user, onLogout }) {
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch("/api/admin/dashboard");
        if (!response.ok) throw new Error("Gagal memuat data");
        const data = await response.json();
        setDashboardData(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const TabButton = ({ tabName, currentTab, setTab, children }) => (
    <button
      onClick={() => setTab(tabName)}
      className={`px-4 py-2 text-sm font-medium rounded-md ${
        currentTab === tabName
          ? "bg-blue-600 text-white"
          : "text-gray-600 hover:bg-gray-200"
      }`}
    >
      {children}
    </button>
  );

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
        <h2 className="text-xl font-semibold text-gray-800">Admin Dashboard</h2>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            Selamat datang,{" "}
            <span className="font-semibold">{user?.name || "Admin"}</span>!
          </span>
          <button
            onClick={onLogout}
            className="bg-red-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>
      <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
        {isLoading ? (
          <p className="text-center">Memuat...</p>
        ) : !dashboardData ? (
          <p className="text-center text-red-500">Gagal memuat data.</p>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                title="Total Aktivitas"
                value={dashboardData.stats.totalLogs}
                icon={
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"
                    />
                  </svg>
                }
              />
              <StatCard
                title="Total Anggota Tim"
                value={dashboardData.stats.totalTeamMembers}
                icon={
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                }
              />
              <StatCard
                title="Total Template"
                value={dashboardData.stats.totalTemplates}
                icon={
                  <svg
                    className="h-6 w-6 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                }
              />
            </div>
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                <TabButton
                  tabName="dashboard"
                  currentTab={activeTab}
                  setTab={setActiveTab}
                >
                  Ringkasan
                </TabButton>
                <TabButton
                  tabName="teams"
                  currentTab={activeTab}
                  setTab={setActiveTab}
                >
                  Manajemen Tim
                </TabButton>
                <TabButton
                  tabName="maintenance-templates"
                  currentTab={activeTab}
                  setTab={setActiveTab}
                >
                  Template Maintenance
                </TabButton>
                {/* --- TOMBOL TAB BARU DITAMBAHKAN DI SINI --- */}
                <TabButton
                  tabName="logs"
                  currentTab={activeTab}
                  setTab={setActiveTab}
                >
                  Manajemen Log
                </TabButton>
              </nav>
            </div>
            <div>
              {activeTab === "dashboard" && (
                <ActivityTab data={dashboardData} isLoading={isLoading} />
              )}
              {activeTab === "teams" && <TeamManagement />}
              {activeTab === "maintenance-templates" && (
                <MaintenanceTemplatePage />
              )}
              {/* --- KONTEN TAB BARU DITAMBAHKAN DI SINI --- */}
              {activeTab === "logs" && <ActivityLogManagement />}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
