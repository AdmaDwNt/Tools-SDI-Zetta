// File: app/components/pages/AsfTemplatePage.js

import { useState, useEffect } from "react";

const AsfTemplatePage = () => {
  const [customerName, setCustomerName] = useState("");
  const [customerId, setCustomerId] = useState("");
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
    navigator.clipboard.writeText(generatedText).then(() => {
      showToast("Template ASF berhasil disalin!");
      // Di sini bisa ditambahkan fungsi saveActivityToDb jika perlu
    });
  };

  useEffect(() => {
    const template = `Dear Admin Technical,

Berikut kami lampirkan Acceptance of service form yang telah di lengkapi pelanggan an ${customerName.trim()} (${customerId.trim()}),

Demikian di sampaikan,
Terimakasih Atas Perhatian dan kerjasamanya,

Best Regards,`;

    setGeneratedText(customerName.trim() && customerId.trim() ? template : "");
  }, [customerName, customerId]);

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Template Kalimat Kirim ASF
        </h2>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
            <div>
              <label
                htmlFor="asfCustomerName"
                className="text-sm font-medium text-gray-600"
              >
                Nama Pelanggan
              </label>
              <input
                type="text"
                id="asfCustomerName"
                placeholder="Contoh: Dwi Yulianto"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="asfCustomerId"
                className="text-sm font-medium text-gray-600"
              >
                ID Pelanggan
              </label>
              <input
                type="text"
                id="asfCustomerId"
                placeholder="Contoh: 103033494"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-6 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-base font-medium text-gray-800 mb-2">
              Hasil Template
            </h3>
            <div className="border border-gray-200 rounded-lg p-4">
              <textarea
                readOnly
                className="w-full text-sm bg-gray-50 border-0 rounded-md p-2 h-48 whitespace-pre-wrap"
                value={generatedText}
                placeholder="Masukkan nama dan ID pelanggan untuk melihat hasilnya..."
              ></textarea>
              <button
                onClick={copyToClipboard}
                className="w-full mt-4 bg-green-500 text-white font-semibold py-2 rounded-md hover:bg-green-600"
              >
                Salin Template ASF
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

export default AsfTemplatePage;
