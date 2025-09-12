// File: app/components/pages/DashboardPage.js

import Image from "next/image";

// Komponen Kartu untuk setiap alat
const ToolCard = ({ pageId, title, description, icon, setActivePage }) => (
  <button
    onClick={() => setActivePage(pageId)}
    className="bg-white p-6 rounded-lg shadow-md border border-gray-200 text-left hover:shadow-lg hover:border-blue-500 transition-all duration-300 group flex flex-col h-full"
  >
    <div className="flex-shrink-0">{icon}</div>
    <div className="flex flex-col flex-grow mt-4">
      <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600">
        {title}
      </h3>
      <p className="mt-2 text-sm text-gray-500 flex-grow">{description}</p>
    </div>
  </button>
);

// --- PERUBAHAN DI SINI ---
// Tambahkan { setActivePage } sebagai properti
export default function DashboardPage({ setActivePage }) {
  const tools = [
    {
      id: "provisioning-report",
      title: "Report Provisioning",
      description: "Buat laporan harian tim provisioning untuk Bpk. Arik.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-blue-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V7a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      id: "format-pelanggan",
      title: "Format Pelanggan",
      description: "Ekstrak dan format data pelanggan dari teks mentah.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-green-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
          />
        </svg>
      ),
    },
    {
      id: "asf-generator",
      title: "ASF Generator",
      description:
        "Buat dokumen Acceptance Service Form (ASF) dalam format PDF.",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-purple-500"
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
      ),
    },
  ];

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Dashboard Aplikasi
        </h2>
        {/* --- PERUBAHAN DI SINI --- */}
        {/* Tambahkan onClick untuk mengubah halaman ke 'login' */}
        <button
          onClick={() => setActivePage("login")}
          className="bg-gray-800 text-white font-semibold py-2 px-4 rounded-md hover:bg-gray-700 transition"
        >
          Login Admin
        </button>
      </header>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="flex items-center gap-4">
            <Image
              src="/Logo-SDI.webp"
              alt="Company Logo"
              width={50}
              height={50}
              className="rounded-full"
            />
            <div>
              <h2 className="text-xl font-semibold text-gray-700">
                Selamat Datang di DIMAS Tools v2
              </h2>
              <p className="mt-1 text-gray-500">
                Pilih alat yang Anda butuhkan di bawah ini untuk memulai.
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard
              key={tool.id}
              setActivePage={setActivePage}
              pageId={tool.id}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
            />
          ))}
        </div>
      </div>
    </>
  );
}
