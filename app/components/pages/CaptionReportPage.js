/*
 * ================================================================================================
 * File: /app/components/pages/CaptionReportPage.js
 * ================================================================================================
 *
 * REVISI:
 * 1. Mengembalikan fungsionalitas asli dari Caption Report.
 * 2. Menambahkan fungsi saveActivityToDb untuk mengirim log aktivitas ke database.
 * 3. Memanggil fungsi tersebut setiap kali tombol COPY ditekan.
 *
 */

import { useState, useEffect } from "react";

const CaptionReportPage = () => {
  // State untuk semua input form
  const [customerData, setCustomerData] = useState("");
  const [ontTypeLama, setOntTypeLama] = useState("ONT ZTE - F660 V9");
  const [ontTypeBaru, setOntTypeBaru] = useState("ONT Dual Band - F670L");
  const [snLama, setSnLama] = useState("");
  const [snBaru, setSnBaru] = useState("");

  // State untuk data pelanggan yang sudah diparsing
  const [parsedCustomer, setParsedCustomer] = useState({ id: "", name: "" });

  // State untuk hasil output caption
  const [captionLama, setCaptionLama] = useState("");
  const [captionBaru, setCaptionBaru] = useState("");

  // State untuk notifikasi toast
  const [toast, setToast] = useState({ show: false, message: "" });

  const placeholderText = `ID Pelanggan
0000000000
Nama Pelanggan
Dimas Duwianto
Status Layanan
       AKTIF`;

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  // --- FUNGSI BARU UNTUK SIMPAN KE DATABASE ---
  const saveActivityToDb = async (tool, output) => {
    if (!output || !parsedCustomer.id) return;

    try {
      const response = await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolUsed: tool,
          rawData: `Data Pelanggan:\n${customerData}\nSN Lama: ${snLama}\nSN Baru: ${snBaru}`,
          generatedOutput: output,
          customerName: parsedCustomer.name,
          customerId: parsedCustomer.id,
        }),
      });
      if (!response.ok) {
        throw new Error("Gagal menyimpan aktivitas ke database");
      }
      console.log(`Aktivitas untuk ${tool} berhasil disimpan.`);
    } catch (error) {
      console.error(error);
      showToast("Gagal menyimpan riwayat aktivitas.");
    }
  };

  const copyToClipboard = (text, label) => {
    if (
      !text ||
      text.trim() === "" ||
      !parsedCustomer.id ||
      (!snLama.trim() && !snBaru.trim())
    ) {
      showToast(`Data pelanggan dan setidaknya satu SN wajib diisi.`);
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showToast(`${label} berhasil disalin!`);
        // Hanya simpan jika text yang disalin bukan placeholder
        if (text.includes(parsedCustomer.id)) {
          saveActivityToDb(label, text);
        }
      })
      .catch((err) => {
        console.error("Gagal menyalin:", err);
        showToast(`Gagal menyalin.`);
      });
  };

  useEffect(() => {
    const lines = customerData.split("\n");
    let id = "",
      name = "";
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.toLowerCase() === "id pelanggan") id = lines[++i]?.trim() || "";
      else if (line.toLowerCase() === "nama pelanggan")
        name = lines[++i]?.trim() || "";
    }

    setParsedCustomer({ id, name });

    const customerInfo = name && id ? `an ${name} (${id})` : "";

    // Hanya generate caption jika ada SN yang diisi
    setCaptionLama(
      snLama.trim() ? `SN Modem lama: ${snLama.trim()} ${customerInfo}` : ""
    );
    setCaptionBaru(
      snBaru.trim() ? `SN Modem baru: ${snBaru.trim()} ${customerInfo}` : ""
    );
  }, [customerData, snLama, snBaru]);

  const handleClear = () => {
    setCustomerData("");
    setOntTypeLama("ONT ZTE - F660 V9");
    setOntTypeBaru("ONT Dual Band - F670L");
    setSnLama("");
    setSnBaru("");
    showToast("Semua data telah dibersihkan.");
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Report | Admin-Procure-Technical-JATIM
        </h2>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Kolom Input */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-base font-medium text-gray-700 block mb-3">
              Masukkan Data
            </h3>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="captionCustomerData"
                  className="text-sm font-medium text-gray-600"
                >
                  Data Pelanggan
                </label>
                <textarea
                  id="captionCustomerData"
                  placeholder={placeholderText}
                  rows="5"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-textarea"
                  value={customerData}
                  onChange={(e) => setCustomerData(e.target.value)}
                ></textarea>
              </div>
              <div>
                <label
                  htmlFor="captionOntTypeLama"
                  className="text-sm font-medium text-gray-600"
                >
                  Tipe ONT Lama
                </label>
                <select
                  id="captionOntTypeLama"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-select"
                  value={ontTypeLama}
                  onChange={(e) => setOntTypeLama(e.target.value)}
                >
                  <option>ONT ZTE - F660 V9</option>
                  <option>ONT Dual Band - F670L</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="captionOntTypeBaru"
                  className="text-sm font-medium text-gray-600"
                >
                  Tipe ONT Baru
                </label>
                <select
                  id="captionOntTypeBaru"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-select"
                  value={ontTypeBaru}
                  onChange={(e) => setOntTypeBaru(e.target.value)}
                >
                  <option>ONT Dual Band - F670L</option>
                  <option>ONT ZTE - F660 V9</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="captionSnLama"
                  className="text-sm font-medium text-gray-600"
                >
                  SN Modem Lama
                </label>
                <input
                  type="text"
                  id="captionSnLama"
                  placeholder="SN Modem Lama"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-input"
                  value={snLama}
                  onChange={(e) => setSnLama(e.target.value)}
                />
              </div>
              <div>
                <label
                  htmlFor="captionSnBaru"
                  className="text-sm font-medium text-gray-600"
                >
                  SN Modem Baru
                </label>
                <input
                  type="text"
                  id="captionSnBaru"
                  placeholder="SN Modem Baru"
                  className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500 form-input"
                  value={snBaru}
                  onChange={(e) => setSnBaru(e.target.value)}
                />
              </div>
              <button
                onClick={handleClear}
                className="w-full bg-red-600 text-white font-medium py-2 px-5 rounded-md hover:bg-red-700 transition transform active:scale-95"
              >
                Hapus
              </button>
            </div>
          </div>

          {/* Kolom Hasil Caption */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-base font-medium text-gray-700 block mb-3">
              Hasil Caption
            </h3>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 font-semibold text-gray-800">
                    Lama:
                  </p>
                  <button
                    onClick={() =>
                      copyToClipboard(captionLama, "Caption SN Lama")
                    }
                    className="copy-btn bg-gray-200 text-gray-600 px-2 py-1 text-xs font-semibold rounded hover:bg-gray-300 flex-shrink-0"
                  >
                    COPY
                  </button>
                </div>
                <p className="text-gray-800 text-sm break-words min-h-[20px]">
                  {captionLama}
                </p>
              </div>
              <div className="border border-gray-200 rounded-lg p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 font-semibold text-gray-800">
                    Baru:
                  </p>
                  <button
                    onClick={() =>
                      copyToClipboard(captionBaru, "Caption SN Baru")
                    }
                    className="copy-btn bg-gray-200 text-gray-600 px-2 py-1 text-xs font-semibold rounded hover:bg-gray-300 flex-shrink-0"
                  >
                    COPY
                  </button>
                </div>
                <p className="text-gray-800 text-sm break-words min-h-[20px]">
                  {captionBaru}
                </p>
              </div>
            </div>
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

export default CaptionReportPage;
