// File: app/components/pages/TeamManagement.js

import { useState, useEffect } from "react";

const TeamManagement = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // State untuk form
  const [isEditing, setIsEditing] = useState(false);
  const [currentMemberId, setCurrentMemberId] = useState(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("Provisioning");

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(
      () => setToast({ show: false, message: "", type: "success" }),
      3000
    );
  };

  const fetchTeamMembers = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/team-members");
      if (!response.ok) throw new Error("Gagal memuat data tim");
      const data = await response.json();
      setTeamMembers(data);
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const clearForm = () => {
    setName("");
    setRole("Provisioning");
    setIsEditing(false);
    setCurrentMemberId(null);
  };

  const handleEdit = (member) => {
    setIsEditing(true);
    setCurrentMemberId(member.id);
    setName(member.name);
    setRole(member.role);
    window.scrollTo(0, 0); // Scroll ke atas untuk fokus pada form
  };

  const handleDelete = async (memberId) => {
    if (!confirm("Apakah Anda yakin ingin menghapus anggota ini?")) return;

    try {
      const response = await fetch(`/api/team-members/${memberId}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Gagal menghapus anggota");
      }
      showToast("Anggota berhasil dihapus.");
      fetchTeamMembers(); // Muat ulang data
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast("Nama tidak boleh kosong.", "error");
      return;
    }

    const url = isEditing
      ? `/api/team-members/${currentMemberId}`
      : "/api/team-members";
    const method = isEditing ? "PUT" : "POST";

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Operasi gagal");
      }
      showToast(
        isEditing
          ? "Anggota berhasil diperbarui."
          : "Anggota berhasil ditambahkan."
      );
      clearForm();
      fetchTeamMembers();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Manajemen Anggota Tim
      </h3>

      {/* Form untuk Tambah/Edit */}
      <form onSubmit={handleSubmit} className="mb-6 pb-6 border-b">
        <h4 className="text-md font-semibold text-gray-800 mb-2">
          {isEditing ? "Edit Anggota Tim" : "Tambah Anggota Baru"}
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700"
            >
              Nama
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
              placeholder="Contoh: Dimas Duwianto"
            />
          </div>
          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-gray-700"
            >
              Peran
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            >
              <option>Provisioning</option>
              <option>Technical</option>
              <option>Admin</option>
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700"
            >
              {isEditing ? "Simpan Perubahan" : "Tambah"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={clearForm}
                className="w-full bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md hover:bg-gray-300"
              >
                Batal
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Tabel Daftar Anggota */}
      <h4 className="text-md font-semibold text-gray-800 mb-2">Daftar Tim</h4>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nama
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Peran
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Aksi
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
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEdit(member)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(member.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Toast Notification */}
      <div
        className={`fixed bottom-5 right-5 py-2 px-4 rounded-lg shadow-lg text-white ${
          toast.type === "success" ? "bg-green-500" : "bg-red-500"
        } transition-opacity duration-300 ${
          toast.show ? "opacity-100" : "opacity-0"
        }`}
      >
        {toast.message}
      </div>
    </div>
  );
};

export default TeamManagement;
