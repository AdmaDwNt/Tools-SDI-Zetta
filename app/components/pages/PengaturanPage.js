/*
 * ================================================================================================
 * File: /app/components/pages/PengaturanPage.tsx
 * ================================================================================================
 *
 * Halaman Pengaturan yang fungsional dengan layout yang konsisten.
 *
 */

const PengaturanPage = () => {
  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-800">Pengaturan</h2>
      </header>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Profil Pengguna
          </h3>
          <p className="text-gray-600 mt-2">
            Pengaturan profil akan tersedia di sini di masa mendatang.
          </p>
        </div>
      </div>
    </>
  );
};

export default PengaturanPage;
