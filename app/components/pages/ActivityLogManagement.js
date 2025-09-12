// File: app/components/pages/ActivityLogManagement.js

import { useState, useEffect } from "react";

const ActivityLogManagement = () => {
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState({
    show: false,
    message: "",
    type: "success",
  });

  // State untuk modal edit
  const [isEditing, setIsEditing] = useState(false);
  const [currentLog, setCurrentLog] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(
      () => setToast({ show: false, message: "", type: "success" }),
      3000
    );
  };

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/logs");
      if (!response.ok) throw new Error("Gagal memuat log");
      const data = await response.json();
      setLogs(data);
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleEditClick = (log) => {
    setCurrentLog({ ...log }); // Salin log ke state
    setIsEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`/api/logs/${currentLog.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentLog),
      });
      if (!response.ok) throw new Error("Gagal memperbarui log");
      showToast("Log berhasil diperbarui.");
      setIsEditing(false);
      fetchLogs();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Yakin ingin menghapus log ini secara permanen?")) return;
    try {
      const response = await fetch(`/api/logs/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Gagal menghapus log");
      showToast("Log berhasil dihapus.");
      fetchLogs();
    } catch (error) {
      showToast(error.message, "error");
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Manajemen Log Aktivitas
      </h3>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Waktu
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Alat
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Pelanggan
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Output
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {isLoading ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  Memuat...
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-4 whitespace-nowrap text-sm">
                    {formatDate(log.timestamp)}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                    {log.toolUsed}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm">
                    {log.customerName || "-"} ({log.customerId || "-"})
                  </td>
                  <td className="px-4 py-4 text-sm max-w-sm truncate">
                    {log.generatedOutput}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                    <button
                      onClick={() => handleEditClick(log)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(log.id)}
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

      {/* Modal untuk Edit */}
      {isEditing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg">
            <h3 className="text-lg font-bold mb-4">Edit Log</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">
                  Nama Pelanggan
                </label>
                <input
                  type="text"
                  value={currentLog.customerName || ""}
                  onChange={(e) =>
                    setCurrentLog({
                      ...currentLog,
                      customerName: e.target.value,
                    })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">
                  ID Pelanggan
                </label>
                <input
                  type="text"
                  value={currentLog.customerId || ""}
                  onChange={(e) =>
                    setCurrentLog({ ...currentLog, customerId: e.target.value })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Output</label>
                <textarea
                  rows="4"
                  value={currentLog.generatedOutput}
                  onChange={(e) =>
                    setCurrentLog({
                      ...currentLog,
                      generatedOutput: e.target.value,
                    })
                  }
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                ></textarea>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-md"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-md"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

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

export default ActivityLogManagement;
