// File: app/components/pages/DinasLuarPage.js

import { useState } from "react";

const DinasLuarPage = () => {
  const [customerName, setCustomerName] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [drafts, setDrafts] = useState([]);
  const [finalReport, setFinalReport] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  const addDraft = () => {
    if (!customerName.trim() || !customerId.trim()) {
      showToast("Nama dan ID Pelanggan wajib diisi.");
      return;
    }
    const newDraft = `Giat Maintenance klien retail FTTH kediri an ${customerName.trim()} id ${customerId.trim()}`;
    setDrafts([...drafts, newDraft]);
    setCustomerName("");
    setCustomerId("");
    showToast("Giat berhasil ditambahkan ke draft.");
  };

  const generateFinalReport = () => {
    if (drafts.length === 0) {
      showToast("Tidak ada draft untuk digabungkan.");
      return;
    }
    const report = drafts.join(", ");
    setFinalReport(report);
    showToast("Laporan akhir berhasil dibuat.");
  };

  const copyToClipboard = (text) => {
    if (!text.trim()) {
      showToast("Tidak ada laporan untuk disalin.");
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showToast("Laporan akhir berhasil disalin!");
        // Di sini kita bisa menambahkan fungsi saveActivityToDb jika perlu
      })
      .catch((err) => {
        console.error(err);
        showToast("Gagal menyalin laporan.");
      });
  };

  const deleteDraft = (indexToDelete) => {
    setDrafts(drafts.filter((_, index) => index !== indexToDelete));
    showToast("Draft berhasil dihapus.");
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Template Giat Dinas Luar
        </h2>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Kolom Kiri: Input dan Draft */}
          <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
            <div>
              <h3 className="text-base font-medium text-gray-700">
                Tambah Giat Maintenance
              </h3>
              <div className="space-y-4 mt-2">
                <div>
                  <label
                    htmlFor="dinasLuarCustomerName"
                    className="text-sm font-medium text-gray-600"
                  >
                    Nama Pelanggan
                  </label>
                  <input
                    type="text"
                    id="dinasLuarCustomerName"
                    placeholder="Contoh: Satria Arif Santosa"
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="dinasLuarCustomerId"
                    className="text-sm font-medium text-gray-600"
                  >
                    ID Pelanggan
                  </label>
                  <input
                    type="text"
                    id="dinasLuarCustomerId"
                    placeholder="Contoh: 103020634"
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                  />
                </div>
                <button
                  onClick={addDraft}
                  className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700"
                >
                  Tambah ke Draft
                </button>
              </div>
            </div>
            <div>
              <h3 className="text-base font-medium text-gray-700">
                Daftar Draft Giat
              </h3>
              <div className="mt-2 space-y-2 max-h-60 overflow-y-auto pr-2 border-t pt-2">
                {drafts.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">
                    Belum ada draft.
                  </p>
                ) : (
                  drafts.map((draft, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 p-3 rounded-md border flex justify-between items-center text-sm"
                    >
                      <p className="text-gray-800">{draft}</p>
                      <button
                        onClick={() => deleteDraft(index)}
                        className="p-1 text-red-500 hover:text-red-700"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Hasil Laporan Akhir */}
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
            <h3 className="text-base font-medium text-gray-800 mb-2">
              Laporan Akhir
            </h3>
            <div className="border border-gray-200 rounded-lg p-4 flex flex-col flex-grow">
              <textarea
                readOnly
                value={finalReport}
                className="w-full text-sm bg-gray-50 border-0 rounded-md p-2 text-gray-800 flex-grow h-64"
                placeholder="Klik 'Gabungkan Draft' untuk melihat hasilnya..."
              ></textarea>
              <div className="flex gap-4 mt-4">
                <button
                  onClick={generateFinalReport}
                  className="w-1/2 bg-purple-600 text-white font-semibold py-2 rounded-md hover:bg-purple-700"
                >
                  Gabungkan Draft
                </button>
                <button
                  onClick={() => copyToClipboard(finalReport)}
                  className="w-1/2 bg-green-500 text-white font-semibold py-2 rounded-md hover:bg-green-600"
                >
                  Salin Laporan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        id="toast"
        className={`fixed bottom-5 right-5 bg-gray-900 text-white py-2.5 px-5 rounded-lg shadow-xl transition-all duration-300 ${
          toast.show ? "opacity-100" : "opacity-0"
        }`}
      >
        <span>{toast.message}</span>
      </div>
    </>
  );
};

export default DinasLuarPage;
