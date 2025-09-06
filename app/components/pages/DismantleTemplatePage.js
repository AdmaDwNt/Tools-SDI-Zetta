// File: app/components/pages/DismantleTemplatePage.js

import { useState, useEffect } from "react";

const DismantleTemplatePage = () => {
  const [customerName, setCustomerName] = useState("");
  const [greeting, setGreeting] = useState("Bapak");
  const [generatedText, setGeneratedText] = useState("");
  const [toast, setToast] = useState({ show: false, message: "" });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  const copyToClipboard = () => {
    if (!generatedText.trim()) {
      showToast("Tidak ada teks untuk disalin.");
      return;
    }
    navigator.clipboard
      .writeText(generatedText)
      .then(() => {
        showToast("Template narasi berhasil disalin!");
        // Kita bisa tambahkan logging di sini jika diperlukan
      })
      .catch((err) => {
        showToast("Gagal menyalin teks.");
        console.error(err);
      });
  };

  useEffect(() => {
    const hours = new Date().getHours();
    let timeOfDay;
    if (hours < 12) {
      timeOfDay = "Pagi";
    } else if (hours < 15) {
      timeOfDay = "Siang";
    } else if (hours < 19) {
      timeOfDay = "Sore";
    } else {
      timeOfDay = "Malam";
    }

    // Auto-detect sapaan (logika sederhana)
    if (
      customerName.toLowerCase().endsWith("i") ||
      customerName.toLowerCase().endsWith("a")
    ) {
      setGreeting("Ibu");
    } else {
      setGreeting("Bapak");
    }

    const template = `Assalamualaikum wr.wb.
Selamat ${timeOfDay}. Saya Dimas Duwianto dari SDI Zetta WiFi.
Apakah benar ini dengan ${greeting} ${customerName.trim()}?

Di sini saya ingin melakukan pengambilan perangkat modem. Agar lebih mudah menemukan lokasi, bolehkah saya meminta share location dan foto rumah Anda? Terima kasih banyak atas kerja samanya. 🙏`;

    setGeneratedText(customerName.trim() ? template : "");
  }, [customerName, greeting]);

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Template Narasi Dismantle
        </h2>
      </header>

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
            <div>
              <label
                htmlFor="customerName"
                className="text-sm font-medium text-gray-600"
              >
                Nama Pelanggan
              </label>
              <input
                type="text"
                id="customerName"
                placeholder="Contoh: Anwar Nuris"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="greeting"
                className="text-sm font-medium text-gray-600"
              >
                Sapaan
              </label>
              <select
                id="greeting"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2 text-gray-800 focus:ring-2 focus:ring-blue-500"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
              >
                <option>Bapak</option>
                <option>Ibu</option>
              </select>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-base font-medium text-gray-800 mb-2">
              Hasil Template
            </h3>
            <div className="border border-gray-200 rounded-lg p-4">
              <textarea
                readOnly
                className="w-full text-sm bg-gray-50 border-0 rounded-md p-2 text-gray-800 h-48 whitespace-pre-wrap"
                value={generatedText}
                placeholder="Masukkan nama pelanggan untuk melihat hasilnya..."
              ></textarea>
              <button
                onClick={copyToClipboard}
                className="w-full mt-4 bg-green-500 text-white font-semibold py-2 rounded-md hover:bg-green-600 transition"
              >
                Salin Narasi
              </button>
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

export default DismantleTemplatePage;
