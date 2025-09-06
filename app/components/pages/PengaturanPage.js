// File: app/components/pages/PengaturanPage.js

import { useState, useEffect } from "react";

const PengaturanPage = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("Provisioning");
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const fetchTeamMembers = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/team-members");
      const data = await response.json();
      setTeamMembers(data);
    } catch (error) {
      console.error(error);
      showToast("Gagal memuat daftar tim.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!newName.trim()) {
      showToast("Nama tidak boleh kosong.");
      return;
    }
    try {
      const response = await fetch("/api/team-members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newName, role: newRole }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal menambahkan anggota");
      }

      setNewName("");
      setNewRole("Provisioning");
      showToast(`${data.name} berhasil ditambahkan.`);
      fetchTeamMembers(); // Muat ulang daftar tim
    } catch (error) {
      console.error(error);
      showToast(error.message);
    }
  };

  // Nanti kita akan tambahkan fungsi handleDeleteMember di sini

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-800">Pengaturan</h2>
      </header>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h3 className="text-lg font-semibold text-gray-900">
              Manajemen Tim
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Tambah atau hapus anggota tim yang akan digunakan di berbagai
              fitur.
            </p>

            {/* Form Tambah Anggota */}
            <form
              onSubmit={handleAddMember}
              className="mt-4 flex items-end gap-4 border-t pt-4"
            >
              <div className="flex-grow">
                <label
                  htmlFor="new-name"
                  className="text-sm font-medium text-gray-700"
                >
                  Nama Anggota Baru
                </label>
                <input
                  id="new-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Contoh: Dimas Duwianto"
                />
              </div>
              <div>
                <label
                  htmlFor="new-role"
                  className="text-sm font-medium text-gray-700"
                >
                  Peran
                </label>
                <select
                  id="new-role"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="mt-1 w-full p-2 border border-gray-300 rounded-md"
                >
                  <option>Provisioning</option>
                  <option>Technical</option>
                  <option>Admin</option>
                </select>
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white font-semibold px-5 py-2 rounded-md hover:bg-blue-700"
              >
                Tambah
              </button>
            </form>

            {/* Daftar Anggota Tim */}
            <div className="mt-6">
              <h4 className="text-md font-semibold text-gray-800">
                Daftar Tim Saat Ini
              </h4>
              <div className="mt-2 border rounded-lg overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nama
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Peran
                      </th>
                      <th className="relative px-6 py-3">
                        <span className="sr-only">Aksi</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {isLoading ? (
                      <tr>
                        <td colSpan="3" className="text-center py-4">
                          Memuat data...
                        </td>
                      </tr>
                    ) : (
                      teamMembers.map((member) => (
                        <tr key={member.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {member.name}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {member.role}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            {/* Tombol Hapus akan ditambahkan di sini */}
                            <button className="text-red-600 hover:text-red-900">
                              Hapus
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="toast" className={`...`}>
        <span>{toast.message}</span>
      </div>
    </>
  );
};

export default PengaturanPage;
