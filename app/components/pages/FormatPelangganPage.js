// File: app/components/pages/FormatPelangganPage.js

import { useState, useEffect } from "react";

const FormatPelangganPage = () => {
  // State untuk input & output utama
  const [inputText, setInputText] = useState("");
  const [outputData, setOutputData] = useState({
    id: "",
    nama: "",
    status: "",
    alamat: "",
    email: "",
    telepon: "",
    all: "",
  });

  // State khusus untuk fitur Follow Up
  const [followUpDate, setFollowUpDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [followUpText, setFollowUpText] = useState("");

  // State untuk notifikasi toast
  const [toast, setToast] = useState({ show: false, message: "" });

  const placeholderText = `ID Pelanggan
0000000000
Nama Pelanggan
Dimas Duwianto
Status Layanan
       AKTIF
Alamat Pemasangan
Jl Jalan Biar Sehat No Ciu (No Maxi)
RT. 00 RW. 00
Semen Kulon, Kediri
Jawa Timur, Jawa Selatan - 250406
Alamat Email
contoh@email.com
No Telepon Seluler (HP)
081234567890
No Telepon Rumah
(0354)123456`;

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  const saveActivityToDb = async (tool, output) => {
    if (!outputData.id) return;
    try {
      const response = await fetch("/api/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          toolUsed: tool,
          rawData: inputText,
          generatedOutput: output,
          customerName: outputData.nama,
          customerId: outputData.id,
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
    if (!text || text.trim() === "") {
      showToast(`Tidak ada data untuk disalin.`);
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        showToast(`${label} berhasil disalin!`);
        if (label === "Semua Data") {
          saveActivityToDb("Format Pelanggan - Semua Data", text);
        } else if (label === "Data Follow Up") {
          saveActivityToDb("Format Pelanggan - Follow Up", text);
        }
      })
      .catch((err) => {
        console.error("Gagal menyalin:", err);
        showToast(`Gagal menyalin.`);
      });
  };

  useEffect(() => {
    const lines = inputText.split("\n");
    let id = "",
      nama = "",
      status = "",
      email = "",
      telepon = "";
    let isAlamat = false;
    let alamatLines = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      const lowerLine = line.toLowerCase();
      const nextLine = lines[i + 1]?.trim() || "";

      if (lowerLine === "id pelanggan") {
        id = nextLine;
        i++;
      } else if (lowerLine === "nama pelanggan") {
        nama = nextLine;
        i++;
      } else if (lowerLine === "status layanan") {
        status = nextLine;
        i++;
      } else if (lowerLine === "alamat email") {
        email = nextLine;
        i++;
        isAlamat = false;
      } else if (lowerLine.includes("no telepon seluler")) {
        telepon = nextLine;
        i++;
        isAlamat = false;
      } else if (lowerLine.includes("no telepon rumah") && !telepon) {
        telepon = nextLine;
        i++;
        isAlamat = false;
      } else if (lowerLine === "alamat pemasangan") {
        isAlamat = true;
      } else if (isAlamat && line) {
        alamatLines.push(line);
      }
    }

    const alamat = alamatLines.join(", ");
    const allFormatted = `ID Pelanggan : ${id}\nNama Pelanggan : ${nama}\nStatus Layanan : ${status}\nEmail : ${email}\nTelepon : ${telepon}\nAlamat Pemasangan:\n${alamat}`;
    setOutputData({
      id,
      nama,
      status,
      alamat,
      email,
      telepon,
      all: allFormatted,
    });
  }, [inputText]);

  useEffect(() => {
    const { id, nama, telepon, alamat } = outputData;
    const formattedDate = new Date(followUpDate).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
    const text = `${id}\t${nama}\t${telepon}\t${alamat}\t${formattedDate}`;
    setFollowUpText(text);
  }, [outputData, followUpDate]);

  const handleClear = () => {
    setInputText("");
    showToast("Data telah dibersihkan.");
  };

  return (
    <>
      <header className="h-16 bg-white dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700/50 flex items-center px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Format Data Pelanggan
        </h2>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col lg:col-span-1">
            <label
              htmlFor="inputData"
              className="text-base font-medium text-gray-800 dark:text-gray-200 block mb-2"
            >
              Data Pelanggan
            </label>
            <textarea
              id="inputData"
              className="w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition flex-grow"
              placeholder={placeholderText}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            ></textarea>
            <button
              onClick={handleClear}
              className="mt-4 w-full bg-red-600 text-white font-semibold py-2 px-5 rounded-md hover:bg-red-700 transition transform active:scale-95"
            >
              Hapus
            </button>
          </div>
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-base font-medium text-gray-800 dark:text-gray-200 mb-2">
                Hasil Format Data
              </h3>
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400 truncate">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      ID:
                    </span>{" "}
                    {outputData.id || "-"}
                  </p>
                  <button
                    onClick={() =>
                      copyToClipboard(outputData.id, "ID Pelanggan")
                    }
                    className="copy-btn bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 text-xs font-semibold rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex-shrink-0"
                  >
                    COPY
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400 truncate">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      Nama:
                    </span>{" "}
                    {outputData.nama || "-"}
                  </p>
                  <button
                    onClick={() =>
                      copyToClipboard(outputData.nama, "Nama Pelanggan")
                    }
                    className="copy-btn bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 text-xs font-semibold rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex-shrink-0"
                  >
                    COPY
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      Status:
                    </span>{" "}
                    <span className="font-bold">
                      {outputData.status || "-"}
                    </span>
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400 truncate">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      Email:
                    </span>{" "}
                    {outputData.email || "-"}
                  </p>
                  <button
                    onClick={() => copyToClipboard(outputData.email, "Email")}
                    className="copy-btn bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 text-xs font-semibold rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex-shrink-0"
                  >
                    COPY
                  </button>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600 dark:text-gray-400 truncate">
                    <span className="font-semibold text-gray-800 dark:text-gray-200">
                      Telepon:
                    </span>{" "}
                    {outputData.telepon || "-"}
                  </p>
                  <button
                    onClick={() =>
                      copyToClipboard(outputData.telepon, "Telepon")
                    }
                    className="copy-btn bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 text-xs font-semibold rounded hover:bg-gray-200 dark:hover:bg-gray-600 flex-shrink-0"
                  >
                    COPY
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-base font-medium text-gray-800 dark:text-gray-200 mb-2">
                Hasil Format Alamat
              </h3>
              <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <p className="text-gray-800 dark:text-gray-200 mb-3 min-h-[40px] whitespace-pre-wrap text-sm">
                  {outputData.alamat || "-"}
                </p>
                <button
                  onClick={() => copyToClipboard(outputData.alamat, "Alamat")}
                  className="copy-btn w-full bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700"
                >
                  Salin Alamat Lengkap
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 flex flex-col lg:col-span-1">
            <h3 className="text-base font-medium text-gray-800 dark:text-gray-200 mb-2">
              Hasil Format All
            </h3>
            <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex flex-col flex-grow">
              <textarea
                id="outputAll"
                className="w-full text-sm bg-gray-50 dark:bg-gray-700/50 border-0 rounded-md p-2 text-gray-800 dark:text-gray-200 flex-grow"
                readOnly
                value={outputData.all}
              ></textarea>
              <button
                onClick={() => copyToClipboard(outputData.all, "Semua Data")}
                className="copy-btn w-full mt-2 bg-green-500 text-white font-semibold py-2 rounded-md hover:bg-green-600"
              >
                Salin Semua
              </button>
            </div>
          </div>
        </div>
        <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-base font-medium text-gray-800 dark:text-gray-200 mb-4">
            Format Data Follow Up
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-1">
              <label
                htmlFor="followUpDate"
                className="text-sm font-medium text-gray-600 dark:text-gray-400"
              >
                Tanggal Follow Up
              </label>
              <input
                type="date"
                id="followUpDate"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
                className="mt-1 block w-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-md p-2 focus:ring-2 focus:ring-blue-500 form-input"
              />
            </div>
            <div className="md:col-span-3">
              <textarea
                readOnly
                value={followUpText}
                className="w-full text-sm bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-md p-3 text-gray-800 dark:text-gray-200"
                placeholder="Hasil format untuk disalin ke spreadsheet akan muncul di sini..."
              ></textarea>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard(followUpText, "Data Follow Up")}
            className="copy-btn w-full md:w-auto mt-4 bg-purple-600 text-white font-semibold py-2 px-5 rounded-md hover:bg-purple-700"
          >
            Salin Data Follow Up
          </button>
        </div>
      </div>
      <div
        id="toast"
        className={`fixed bottom-5 right-5 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 py-2.5 px-5 rounded-lg shadow-xl flex items-center gap-3 transition-all duration-300 ease-in-out ${
          toast.show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
        }`}
      >
        <span>{toast.message}</span>
      </div>
    </>
  );
};

export default FormatPelangganPage;
