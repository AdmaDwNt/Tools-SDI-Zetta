/*
 * ================================================================================================
 * File: /app/components/pages/ReportMaterialPage.js
 * ================================================================================================
 *
 * REVISI:
 * - Terhubung ke database untuk menyimpan log aktivitas setiap kali laporan dibuat.
 *
 */

import { useState } from "react";

const ReportMaterialPage = () => {
  // State untuk input form
  const [customerData, setCustomerData] = useState("");
  const [ontType, setOntType] = useState("ONT Dual Band - F670L");
  const [serialNumber, setSerialNumber] = useState("");

  // State untuk menyimpan daftar material yang sudah ditambahkan
  const [materialList, setMaterialList] = useState([]);

  // State untuk menyimpan hasil teks report
  const [reportOutput, setReportOutput] = useState("");

  // State untuk notifikasi toast
  const [toast, setToast] = useState({ show: false, message: "" });

  const placeholderText = `ID Pelanggan
Nama Pelanggan
Status Layanan
       AKTIF       `;

  // Fungsi untuk menampilkan toast
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  // === FUNGSI BARU UNTUK SIMPAN KE DATABASE ===
  const saveActivityToDb = async (reportText) => {
    const firstMaterial = materialList[0];
    if (!firstMaterial) return; // Jangan simpan jika tidak ada data

    try {
      const response = await fetch("/api/logs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          toolUsed: "Report Material",
          generatedOutput: reportText,
          customerName: firstMaterial.customerName,
          customerId: firstMaterial.customerId,
        }),
      });

      if (!response.ok) {
        throw new Error("Gagal menyimpan log ke database");
      }

      console.log("Laporan material berhasil disimpan ke DB.");
      // Opsi: Tampilkan notifikasi sukses jika Anda mau
      // showToast("Riwayat laporan berhasil disimpan.");
    } catch (error) {
      console.error(error);
      showToast("Gagal menyimpan riwayat laporan.");
    }
  };
  // ===========================================

  const copyToClipboard = (text, label) => {
    if (!text || text.trim() === "") {
      showToast(`Tidak ada data untuk disalin.`);
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showToast(`${label} berhasil disalin!`);
      })
      .catch((err) => {
        console.error("Gagal menyalin:", err);
        showToast(`Gagal menyalin.`);
      });
  };

  const parseCustomer = (text) => {
    const lines = text.split("\n");
    let id = "",
      name = "";
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.toLowerCase() === "id pelanggan") id = lines[++i]?.trim() || "";
      else if (line.toLowerCase() === "nama pelanggan")
        name = lines[++i]?.trim() || "";
    }
    return { id, name };
  };

  const handleAddMaterial = () => {
    if (!customerData.trim() || !serialNumber.trim()) {
      showToast("Data Pelanggan dan Serial Number wajib diisi.");
      return;
    }

    const customer = parseCustomer(customerData);
    if (!customer.id || !customer.name) {
      showToast("Format Data Pelanggan tidak valid.");
      return;
    }

    const newMaterial = {
      id: Date.now(),
      customerName: customer.name,
      customerId: customer.id,
      ontType: ontType,
      serialNumber: serialNumber,
    };

    setMaterialList((prevList) => [...prevList, newMaterial]);
    setCustomerData("");
    setSerialNumber("");
    showToast(`Material untuk ${customer.name} berhasil ditambahkan.`);
  };

  const handleDeleteMaterial = (idToDelete) => {
    setMaterialList((prevList) =>
      prevList.filter((item) => item.id !== idToDelete)
    );
    showToast("Item berhasil dihapus.");
  };

  // === FUNGSI INI DIMODIFIKASI ===
  const handleGenerateReport = () => {
    if (materialList.length === 0) {
      showToast("Tidak ada material untuk dilaporkan.");
      return;
    }

    const today = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const header = `Report Material Dimas\nMaintenance FTTH Kediri\nTanggal ${today}\n`;
    const body = materialList
      .map(
        (item) =>
          `* ${item.customerName} (${item.customerId}),\n     | ${item.ontType}\n     | SN : ${item.serialNumber}`
      )
      .join("\n");

    const fullReport = header + body;
    setReportOutput(fullReport);
    copyToClipboard(fullReport, "Laporan");

    // Panggil fungsi simpan ke DB setelah generate
    saveActivityToDb(fullReport);
  };
  // ==============================

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Report Material | SDI JAWATIMUR SQUAD
        </h2>
      </header>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Kolom Input & Daftar */}
          <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
            <div>
              <h3 className="text-base font-medium text-gray-700 block mb-3">
                Tambah Data Material
              </h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="customerDataInput"
                    className="text-sm font-medium text-gray-600"
                  >
                    Data Pelanggan
                  </label>
                  <textarea
                    id="customerDataInput"
                    placeholder={placeholderText}
                    rows="5"
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-textarea"
                    value={customerData}
                    onChange={(e) => setCustomerData(e.target.value)}
                  ></textarea>
                </div>
                <div>
                  <label
                    htmlFor="ontType"
                    className="text-sm font-medium text-gray-600"
                  >
                    Tipe ONT
                  </label>
                  <select
                    id="ontType"
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-select"
                    value={ontType}
                    onChange={(e) => setOntType(e.target.value)}
                  >
                    <option>ONT Dual Band - F670L</option>
                    <option>ONT ZTE - F660 V9</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="serialNumber"
                    className="text-sm font-medium text-gray-600"
                  >
                    Serial Number (SN)
                  </label>
                  <input
                    type="text"
                    id="serialNumber"
                    placeholder="SN ONT"
                    className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-input"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                  />
                </div>
                <button
                  onClick={handleAddMaterial}
                  className="w-full bg-blue-600 text-white font-medium py-2 px-5 rounded-md hover:bg-blue-700 transition transform active:scale-95"
                >
                  Tambah ke Laporan
                </button>
              </div>
            </div>
            <div>
              <h3 className="text-base font-medium text-gray-700 block mb-2">
                Daftar Material
              </h3>
              <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                {materialList.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">
                    Belum ada data ditambahkan.
                  </p>
                ) : (
                  materialList.map((item) => (
                    <div
                      key={item.id}
                      className="bg-gray-50 p-3 rounded-md border flex justify-between items-center text-sm"
                    >
                      <div>
                        <p className="font-semibold text-gray-800">
                          {item.customerName} ({item.customerId})
                        </p>
                        <p className="text-gray-600">
                          {item.ontType} | SN: {item.serialNumber}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDeleteMaterial(item.id)}
                        className="action-btn p-1 text-red-500 hover:text-red-700 hover:bg-red-100 rounded-full"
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

          {/* Kolom Hasil Report */}
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
            <label
              htmlFor="reportOutput"
              className="text-base font-medium text-gray-700 block mb-2"
            >
              Hasil Report
            </label>
            <textarea
              id="reportOutput"
              className="w-full text-sm bg-gray-50 border border-gray-200 rounded-md p-3 text-gray-800 flex-grow whitespace-pre-wrap"
              readOnly
              value={reportOutput}
            ></textarea>
            <button
              onClick={handleGenerateReport}
              className="mt-4 w-full bg-green-500 text-white font-medium py-2 px-5 rounded-md hover:bg-green-600 transition transform active:scale-95"
            >
              Generate & Salin
            </button>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <div
        id="toast"
        className={`fixed bottom-5 right-5 bg-gray-900 text-white py-2.5 px-5 rounded-lg shadow-xl flex items-center gap-3 transition-all duration-300 ease-in-out ${
          toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <span>{toast.message}</span>
      </div>
    </>
  );
};

export default ReportMaterialPage;
