// app/components/pages/ProvisioningReportPage.js
"use client";
import { useState } from "react";

const ReportCategory = ({ title, placeholder, onAdd, onClear }) => {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim()) {
      onAdd(text);
      setText("");
    }
  };

  return (
    <div>
      <h3 className="text-base font-medium text-gray-700 block mb-2">
        {title}
      </h3>
      <textarea
        placeholder={placeholder}
        rows="6"
        className="w-full border border-gray-300 rounded-md p-2 text-sm text-gray-800 focus:ring-2 focus:ring-blue-500"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></textarea>
      <div className="flex gap-2 mt-2">
        <button
          onClick={handleAdd}
          className="flex-grow bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-md hover:bg-blue-700 transition"
        >
          Tambah
        </button>
        <button
          onClick={onClear}
          className="bg-gray-200 text-gray-700 text-sm font-medium py-2 px-4 rounded-md hover:bg-gray-300 transition"
        >
          Hapus List
        </button>
      </div>
    </div>
  );
};

export default function ProvisioningReportPage() {
  const [reportDate, setReportDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [reportData, setReportData] = useState({});
  const [reportOutput, setReportOutput] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  const categories = [
    {
      id: "aktivasi_kediri",
      title: "Aktivasi Pelanggan FTTH Kediri",
      placeholder: "1030...\tNama Pelanggan\n1030...\tNama Pelanggan",
    },
    {
      id: "asf_kediri",
      title: "Input ASF Pelanggan FTTH Kediri",
      placeholder: "1030...\tNama Pelanggan",
    },
    {
      id: "maintenance_kediri",
      title: "Maintenance Pelanggan FTTH Kediri",
      placeholder: "1030...\tNama Pelanggan",
    },
    {
      id: "dismantle_kediri",
      title: "Dismantle Pelanggan FTTH Kediri",
      placeholder: "1030...\tNama Pelanggan",
    },
    {
      id: "spk_dismantle_kediri",
      title: "Input SPK Dismantle FTTH Kediri",
      placeholder: "1030...\tNama Pelanggan",
    },
    {
      id: "aktivasi_nganjuk",
      title: "Aktivasi Pelanggan FTTH Nganjuk",
      placeholder: "1100...\tNama Pelanggan",
    },
  ];

  const handleAddData = (categoryId, text) => {
    const lines = text.split("\n").filter((line) => line.trim() !== "");
    const entries = lines.map((line) => {
      const parts = line.split("\t");
      return {
        customerId: parts[0]?.trim() || "",
        customerName: parts[1]?.trim() || "",
      };
    });

    setReportData((prevData) => ({
      ...prevData,
      [categoryId]: [...(prevData[categoryId] || []), ...entries],
    }));
    showToast(`Data untuk ${categoryId} ditambahkan.`);
  };

  const handleClearCategory = (categoryId) => {
    setReportData((prevData) => {
      const newData = { ...prevData };
      delete newData[categoryId];
      return newData;
    });
    showToast(`List untuk ${categoryId} dibersihkan.`);
  };

  const generateReport = () => {
    const formattedDate = new Date(reportDate + "T00:00:00").toLocaleDateString(
      "id-ID",
      { day: "2-digit", month: "2-digit", year: "numeric" }
    );
    let output = `Selamat malam Pak @Pak Arik BM Kediri\nBerikut Report Tim Provisioning\nTanggal ${formattedDate}\n\n`;

    categories.forEach((cat) => {
      if (reportData[cat.id] && reportData[cat.id].length > 0) {
        output += `${cat.title}\n`;
        output += reportData[cat.id]
          .map((entry) => `${entry.customerId}\t${entry.customerName}`)
          .join("\n");
        output += `\n\n`;
      }
    });
    setReportOutput(output);
    return output;
  };

  const handleGenerateAndCopy = async () => {
    const reportText = generateReport();
    if (!reportText.trim()) {
      showToast("Tidak ada data untuk direport.", "error");
      return;
    }

    navigator.clipboard.writeText(reportText).then(() => {
      showToast("Laporan berhasil digenerate dan disalin!");
    });

    // Kirim data ke database
    try {
      const response = await fetch("/api/provisioning-report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reportDate,
          entries: reportData,
          // Nanti tambahkan userId setelah ada login
        }),
      });
      if (!response.ok) throw new Error("Gagal menyimpan laporan ke database");
      console.log("Laporan berhasil disimpan ke database.");
    } catch (error) {
      console.error(error);
      showToast("Gagal menyimpan riwayat laporan.", "error");
    }
  };

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Report Harian Provisioning
        </h2>
        <div className="flex items-center gap-4">
          <input
            type="date"
            value={reportDate}
            onChange={(e) => setReportDate(e.target.value)}
            className="border border-gray-300 rounded-md p-1.5 text-sm"
          />
          <button
            onClick={handleGenerateAndCopy}
            className="bg-green-500 text-white font-medium py-2 px-5 rounded-md hover:bg-green-600 transition"
          >
            Generate & Salin
          </button>
        </div>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Kolom Input */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <ReportCategory
                key={cat.id}
                title={cat.title}
                placeholder={cat.placeholder}
                onAdd={(text) => handleAddData(cat.id, text)}
                onClear={() => handleClearCategory(cat.id)}
              />
            ))}
          </div>

          {/* Kolom Preview */}
          <div className="bg-white p-4 rounded-md shadow-sm">
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              Preview Laporan
            </h3>
            <textarea
              readOnly
              value={reportOutput}
              className="w-full h-[80vh] bg-gray-50 border border-gray-200 rounded-md p-3 text-xs text-gray-800 whitespace-pre-wrap"
              placeholder="Hasil laporan akan muncul di sini..."
            ></textarea>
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
}
