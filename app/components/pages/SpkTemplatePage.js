// File: app/components/pages/SpkTemplatePage.js

import { useState, useEffect } from "react";

const SpkTemplatePage = () => {
  const [snModem, setSnModem] = useState("");
  const [tglPenarikan, setTglPenarikan] = useState(
    new Date().toISOString().split("T")[0]
  );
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
      showToast("Template SPK berhasil disalin!");
      // Di sini bisa ditambahkan fungsi saveActivityToDb jika perlu
    });
  };

  useEffect(() => {
    const formattedDate = new Date(
      tglPenarikan + "T00:00:00"
    ).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });

    const template = `Dear Rekan Admin Technical,

Berikut kami lampirkan SPK yang sudah di lengkapi,

1. SPK-Dismantel   SN Modem: ${snModem.trim()}      Tanggal Penarikan: ${formattedDate}

Demikian disampaikan,
Terimakasih atas perhatian dan kerjasamanya.`;

    setGeneratedText(snModem.trim() ? template : "");
  }, [snModem, tglPenarikan]);

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">
          Template Kalimat Kirim SPK
        </h2>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 space-y-4">
            <div>
              <label
                htmlFor="spkSnModem"
                className="text-sm font-medium text-gray-600"
              >
                SN Modem
              </label>
              <input
                type="text"
                id="spkSnModem"
                placeholder="Contoh: ZTEGCXXXXXXX"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={snModem}
                onChange={(e) => setSnModem(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="spkTglPenarikan"
                className="text-sm font-medium text-gray-600"
              >
                Tanggal Penarikan
              </label>
              <input
                type="date"
                id="spkTglPenarikan"
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                value={tglPenarikan}
                onChange={(e) => setTglPenarikan(e.target.value)}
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
                placeholder="Masukkan SN Modem untuk melihat hasilnya..."
              ></textarea>
              <button
                onClick={copyToClipboard}
                className="w-full mt-4 bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700"
              >
                Salin Template SPK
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

export default SpkTemplatePage;
