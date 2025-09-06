// File: app/components/pages/MaintenanceTemplatePage.js

import { useState, useEffect } from "react";

const MaintenanceTemplatePage = () => {
  const [templates, setTemplates] = useState([]);
  const [selectedIndication, setSelectedIndication] = useState("");
  const [reportText, setReportText] = useState("");
  const [customerData, setCustomerData] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  const placeholderText = `Nomor tiket: 2025090080
PIC Pelanggan: Susanti
Alamat: Jl Agus Salim...
Telepon: 0813...
ID Cust: 11110456
Indikasi: modem mati`;

  useEffect(() => {
    // Ambil data template dari API saat komponen dimuat
    const fetchTemplates = async () => {
      try {
        const response = await fetch("/api/maintenance-templates");
        if (!response.ok) throw new Error("Gagal mengambil data");
        const data = await response.json();
        setTemplates(data);
        if (data.length > 0) {
          setSelectedIndication(data[0].indication);
        }
      } catch (error) {
        console.error(error);
        showToast("Gagal memuat template dari database.");
      }
    };
    fetchTemplates();
  }, []);

  useEffect(() => {
    const selectedTemplate = templates.find(
      (t) => t.indication === selectedIndication
    );
    if (selectedTemplate) {
      setReportText(selectedTemplate.template);
    } else {
      setReportText("");
    }
  }, [selectedIndication, templates]);

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const copyToClipboard = (text) => {
    if (!text.trim()) {
      showToast("Tidak ada teks untuk disalin.");
      return;
    }
    navigator.clipboard.writeText(text).then(() => {
      showToast("Laporan berhasil disalin!");
      // Di sini kita bisa menambahkan fungsi saveActivityToDb jika perlu
    });
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Template Report Maintenance
        </h2>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Kolom Kiri: Input */}
          <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
            <div>
              <label
                htmlFor="customerData"
                className="text-sm font-medium text-gray-600"
              >
                Data Tiket dari CCS
              </label>
              <textarea
                id="customerData"
                rows="8"
                placeholder={placeholderText}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500"
                value={customerData}
                onChange={(e) => setCustomerData(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="indicationSelect"
                className="text-sm font-medium text-gray-600"
              >
                Pilih Indikasi
              </label>
              <select
                id="indicationSelect"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500"
                value={selectedIndication}
                onChange={(e) => setSelectedIndication(e.target.value)}
              >
                {templates.map((template) => (
                  <option key={template.id} value={template.indication}>
                    {template.indication}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Kolom Kanan: Hasil */}
          <div className="bg-white rounded-lg shadow-md p-6 flex flex-col">
            <h3 className="text-base font-medium text-gray-800 mb-2">
              Hasil Template Laporan
            </h3>
            <div className="border border-gray-200 rounded-lg p-4 flex flex-col flex-grow">
              <textarea
                readOnly
                value={reportText}
                className="w-full text-sm bg-gray-50 border-0 rounded-md p-2 text-gray-800 flex-grow h-64"
              ></textarea>
              <button
                onClick={() => copyToClipboard(reportText)}
                className="w-full mt-4 bg-green-500 text-white font-semibold py-2 rounded-md hover:bg-green-600 transition"
              >
                Salin Laporan
              </button>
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

export default MaintenanceTemplatePage;
