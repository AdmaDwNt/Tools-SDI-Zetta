// File: app/page.tsx

"use client";

import { useState, ReactNode } from "react";
import Image from "next/image";

// Impor semua komponen halaman
import DashboardPage from "@/app/components/pages/DashboardPage";
import FormatPelangganPage from "@/app/components/pages/FormatPelangganPage";
import AsfGeneratorPage from "@/app/components/pages/AsfGeneratorPage";
import ReportMaterialPage from "@/app/components/pages/ReportMaterialPage";
import CaptionReportPage from "@/app/components/pages/CaptionReportPage";
import PengaturanPage from "@/app/components/pages/PengaturanPage";
import ProvisioningReportPage from "@/app/components/pages/ProvisioningReportPage";
import DismantleTemplatePage from "@/app/components/pages/DismantleTemplatePage";
import MaintenanceTemplatePage from "@/app/components/pages/MaintenanceTemplatePage";
import DinasLuarPage from "@/app/components/pages/DinasLuarPage";
import AsfTemplatePage from "@/app/components/pages/AsfTemplatePage";
import SpkTemplatePage from "@/app/components/pages/SpkTemplatePage";
// --- IMPOR BARU UNTUK FITUR ADMIN ---
import LoginPage from "@/app/components/pages/LoginPage";
import AdminDashboardPage from "@/app/components/pages/AdminDashboardPage";

// Definisikan tipe untuk data pengguna
interface User {
  id: number;
  email: string;
  name: string | null;
  role: string;
}

const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 text-gray-400"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

interface SidebarLinkProps {
  pageId: string;
  title: string;
  children: ReactNode;
}

export default function Home() {
  const [activePage, setActivePage] = useState("dashboard");
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Fungsi untuk handle login sukses
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
  };

  // Fungsi untuk handle logout
  const handleLogout = () => {
    setCurrentUser(null);
    setActivePage("dashboard");
  };

  const SidebarLink = ({ pageId, title, children }: SidebarLinkProps) => (
    <a
      href={`#${pageId}`}
      onClick={(e) => {
        e.preventDefault();
        setActivePage(pageId);
      }}
      className={`sidebar-link flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
        activePage === pageId ? "active" : ""
      }`}
    >
      {children}
      <span>{title}</span>
    </a>
  );

  const renderPage = () => {
    // Jika ada user yang login, tampilkan Admin Dashboard
    if (currentUser) {
      return <AdminDashboardPage user={currentUser} onLogout={handleLogout} />;
    }

    // Jika tidak ada user login, tampilkan halaman berdasarkan activePage
    switch (activePage) {
      case "login":
        return (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            setActivePage={setActivePage}
          />
        );
      case "dashboard":
        return <DashboardPage setActivePage={setActivePage} />;
      case "format-pelanggan":
        return <FormatPelangganPage />;
      case "asf-generator":
        return <AsfGeneratorPage />;
      case "report-material":
        return <ReportMaterialPage />;
      case "caption-report":
        return <CaptionReportPage />;
      case "provisioning-report":
        return <ProvisioningReportPage />;
      case "dismantle-template":
        return <DismantleTemplatePage />;
      case "maintenance-template":
        return <MaintenanceTemplatePage />;
      case "dinas-luar":
        return <DinasLuarPage />;
      case "asf-template":
        return <AsfTemplatePage />;
      case "spk-template":
        return <SpkTemplatePage />;
      case "pengaturan":
        return <PengaturanPage />;
      default:
        return <DashboardPage setActivePage={setActivePage} />;
    }
  };

  const showSidebar = !currentUser && activePage !== "login";

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      {/* --- PERBAIKAN: Sidebar sekarang dirender secara kondisional --- */}
      {showSidebar && (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
          <div className="px-4 py-4 border-b border-gray-200">
            <Image
              src="/Zetta-Loading.gif"
              alt="My Tools Logo"
              width={500}
              height={40}
              priority
              unoptimized={true}
            />
            <div className="mt-3 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <SearchIcon />
              </div>
              <input
                type="text"
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
            <SidebarLink pageId="dashboard" title="Dashboard">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </SidebarLink>
            <SidebarLink
              pageId="provisioning-report"
              title="Report Provisioning"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path
                  fillRule="evenodd"
                  d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="format-pelanggan" title="Format Pelanggan">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
                <path
                  fillRule="evenodd"
                  d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="dismantle-template" title="Narasi Dismantle">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
              </svg>
            </SidebarLink>
            <SidebarLink
              pageId="maintenance-template"
              title="Report Maintenance"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01-.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="dinas-luar" title="Giat Dinas Luar">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H11a1 1 0 001-1v-5a1 1 0 00-1-1H6.05a2.5 2.5 0 01-4.9 0H1V5a1 1 0 00-1-1H.5a.5.5 0 010-1H3zM12 8a1 1 0 011-1h5a1 1 0 011 1v5a1 1 0 01-1 1h-5a1 1 0 01-1-1V8z" />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="asf-template" title="Template Kirim ASF">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="spk-template" title="Template Kirim SPK">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M2.166 4.616A2.25 2.25 0 014.25 3h11.5A2.25 2.25 0 0118 5.25v1.44a2.251 2.251 0 01-1.155 1.958L14.75 9.5l1.095 1.848a2.251 2.251 0 011.155 1.958v1.44A2.25 2.25 0 0115.75 17H4.25A2.25 2.25 0 012 14.75v-1.44a2.251 2.251 0 011.155-1.958L5.25 9.5l-1.095-1.848A2.251 2.251 0 012 5.69V5.25a.556.556 0 01.166-.384zM12 6a1 1 0 100-2 1 1 0 000 2z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="caption-report" title="Caption Report">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="report-material" title="Report Material">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path
                  fillRule="evenodd"
                  d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <SidebarLink pageId="asf-generator" title="ASF Generator">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
            <div className="pt-4 pb-2">
              <span className="px-3 text-xs font-semibold text-gray-500 uppercase">
                Tools
              </span>
            </div>
            <a
              href="https://jodies.de/ipcalc"
              target="_blank"
              rel="noopener noreferrer"
              className="sidebar-link flex items-center gap-3 px-3 py-2 rounded-md text-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 4a1 1 0 00-1 1v1a1 1 0 001 1h6a1 1 0 001-1V7a1 1 0 00-1-1H7zM6 12a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-1zm3 0a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1zm3 0a1 1 0 011-1h1a1 1 0 011 1v1a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1z"
                  clipRule="evenodd"
                />
              </svg>
              <span>IP Calculator</span>
            </a>
          </nav>

          <div className="px-4 py-4 border-t border-gray-200">
            <SidebarLink pageId="pengaturan" title="Pengaturan">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01-.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z"
                  clipRule="evenodd"
                />
              </svg>
            </SidebarLink>
          </div>
        </aside>
      )}

      <main className="flex-1 flex flex-col">
        <div
          key={currentUser ? "admin" : activePage}
          className="page-transition flex-1 flex flex-col"
        >
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
