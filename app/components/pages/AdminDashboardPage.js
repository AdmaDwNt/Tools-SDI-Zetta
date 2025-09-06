// File: app/components/pages/AdminDashboardPage.js

const AdminDashboardPage = ({ user, onLogout }) => {
  // Di masa depan, di sini kita akan membangun UI CRUD yang sebenarnya.
  // Untuk saat ini, kita hanya menampilkan pesan selamat datang.
  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
        <h2 className="text-xl font-semibold text-gray-800">
          Admin Dashboard (CRUD)
        </h2>
        <button
          onClick={onLogout}
          className="bg-red-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-red-700 transition"
        >
          Logout
        </button>
      </header>
      <div className="flex-1 p-6">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold">
            Selamat Datang, {user?.name || "Admin"}!
          </h3>
          <p className="mt-2 text-gray-600">
            Anda telah berhasil login. Halaman ini adalah tempat Anda akan
            mengelola semua data aplikasi, seperti daftar tim, template, dan
            melihat semua log aktivitas.
          </p>
        </div>
      </div>
    </>
  );
};

export default AdminDashboardPage;
