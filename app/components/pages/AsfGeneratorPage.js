// /app/components/pages/AsfGeneratorPage.js

import { useState, useEffect } from "react";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

const AsfGeneratorPage = () => {
  // State untuk data dari form
  const [customerData, setCustomerData] = useState("");
  const [parsedData, setParsedData] = useState(null);
  const [typeOfCustomer, setTypeOfCustomer] = useState("New");
  const [circuitId, setCircuitId] = useState("");
  const [typeOfServices, setTypeOfServices] = useState({ zetta: true }); // Default 'Zetta' tercentang
  const [typeOfOrder, setTypeOfOrder] = useState("New Activation");
  const [othersText, setOthersText] = useState("");
  const [contactPerson, setContactPerson] = useState({
    name: "",
    title: "",
    officePhone: "",
  });
  const [capacity, setCapacity] = useState("Up to 25 Mbps");
  const [aEnd, setAEnd] = useState("POP RK 70 Kediri");
  const [vlan, setVlan] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [activationDate, setActivationDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  // State turunan
  const [interconnection, setInterconnection] = useState("");
  const [billingDate, setBillingDate] = useState("");
  const [signDate, setSignDate] = useState("");
  const [notes, setNotes] = useState("");

  const [asfList, setAsfList] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "" });

  const placeholderText = `ID Pelanggan
105051393
Nama Pelanggan
Dinas Perpustakaan Site 2 - Djati Utomo
...`;

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 2500);
  };

  const parseCustomerData = (text) => {
    const lines = text.split("\n").map((line) => line.trim());
    let data = {
      id: "",
      name: "",
      address: "",
      email: "",
      hp: "",
      technicalContact: "",
    };
    let addressLines = [];
    let isAddressSection = false;
    for (let i = 0; i < lines.length; i++) {
      const currentLine = lines[i].toLowerCase();
      if (isAddressSection) {
        if (
          currentLine.includes("alamat email") ||
          currentLine.includes("no telepon")
        )
          isAddressSection = false;
        else if (lines[i]) {
          addressLines.push(lines[i]);
          continue;
        }
      }
      const nextLine = (lines[i + 1] || "").trim();
      if (currentLine.includes("id pelanggan")) {
        data.id = nextLine;
        i++;
      } else if (currentLine.includes("nama pelanggan")) {
        data.name = nextLine;
        data.technicalContact = nextLine.split(" ")[0];
        i++;
      } else if (currentLine.includes("alamat pemasangan"))
        isAddressSection = true;
      else if (currentLine.includes("alamat email")) {
        data.email = nextLine;
        i++;
      } else if (currentLine.includes("no telepon seluler")) {
        data.hp = nextLine;
        i++;
      }
    }
    data.address = addressLines.join("\n");
    return data;
  };

  useEffect(() => {
    setParsedData(parseCustomerData(customerData));
  }, [customerData]);

  useEffect(() => {
    setInterconnection(
      aEnd.trim().toLowerCase().includes("pop rk") ? "RK Kediri" : "-"
    );
    const finalOrderType = typeOfOrder === "Others" ? othersText : typeOfOrder;
    const actDate = new Date(activationDate);
    if (!isNaN(actDate.getTime())) {
      const formattedDate = actDate.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      setNotes(`${finalOrderType} Per tanggal ${formattedDate}`);
      const dateForFields = activationDate.split("-").reverse().join("/");
      setBillingDate(dateForFields);
      setSignDate(dateForFields);
    } else {
      setNotes("");
      setBillingDate("");
      setSignDate("");
    }
  }, [aEnd, typeOfOrder, othersText, activationDate]);

  const handleServiceChange = (e) => {
    const { name, checked } = e.target;
    setTypeOfServices((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSaveToList = () => {
    /* ...Fungsi simpan ke daftar... */
  };
  const generatePdf = async (data) => {
    /* ...Fungsi generate PDF... */
  };

  const previewStyle = {
    position: "absolute",
    fontFamily: "Helvetica, Arial, sans-serif",
    fontSize: "11px",
    color: "black",
    whiteSpace: "pre-wrap",
    lineHeight: "1.2",
  };
  const checkStyle = { ...previewStyle, fontSize: "18px", fontFamily: "Arial" };

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
        <h2 className="text-xl font-semibold text-gray-700">ASF Generator</h2>
        <button
          onClick={handleSaveToList}
          className="action-btn bg-blue-600 text-white font-medium py-2 px-5 rounded-md hover:bg-blue-700"
        >
          Simpan ke Daftar
        </button>
      </header>
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* --- KOLOM KIRI: INPUT --- */}
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                Data Pelanggan Sumber
              </h3>
              <textarea
                value={customerData}
                onChange={(e) => setCustomerData(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md font-mono text-sm"
                rows="10"
                placeholder={placeholderText}
              ></textarea>
            </div>
            {/* ... Form input lainnya ... */}
          </div>

          {/* --- KOLOM KANAN: PREVIEW & LIST --- */}
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-md shadow-sm">
              <h3 className="text-lg font-medium text-gray-800 mb-2">
                Live Preview ASF
              </h3>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  userSelect: "none",
                }}
              >
                <img
                  src="/asf-template.webp"
                  alt="ASF Template Preview"
                  style={{ width: "100%" }}
                />

                {parsedData && (
                  <>
                    {/* --- KOORDINAT PRESISI (diukur dari gambar Anda) --- */}
                    {/* A. Type of Customer */}
                    {typeOfCustomer === "New" && (
                      <span
                        style={{ ...checkStyle, top: "15.1%", left: "7.5%" }}
                      >
                        ✓
                      </span>
                    )}
                    {typeOfCustomer === "Existing" && (
                      <span
                        style={{ ...checkStyle, top: "15.1%", left: "17.6%" }}
                      >
                        ✓
                      </span>
                    )}
                    <span
                      style={{ ...previewStyle, top: "15.3%", left: "64.5%" }}
                    >
                      {parsedData.id}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "16.3%", left: "64.5%" }}
                    >
                      {circuitId}
                    </span>

                    {/* B. Type of Services */}
                    {typeOfServices.zettaNet && (
                      <span
                        style={{ ...checkStyle, top: "17.5%", left: "7.5%" }}
                      >
                        ✓
                      </span>
                    )}
                    {/* ... tambahkan checkbox services lainnya jika perlu ... */}
                    {typeOfServices.zetta && (
                      <span
                        style={{ ...checkStyle, top: "17.5%", left: "52%" }}
                      >
                        ✓
                      </span>
                    )}

                    {/* C. Type of Order */}
                    {typeOfOrder === "New Activation" && (
                      <span
                        style={{ ...checkStyle, top: "20.1%", left: "7.5%" }}
                      >
                        ✓
                      </span>
                    )}
                    {typeOfOrder === "Installation" && (
                      <span
                        style={{ ...checkStyle, top: "20.1%", left: "26.2%" }}
                      >
                        ✓
                      </span>
                    )}
                    {typeOfOrder === "Maintenance" && (
                      <span
                        style={{ ...checkStyle, top: "20.1%", left: "46.5%" }}
                      >
                        ✓
                      </span>
                    )}
                    {typeOfOrder === "Others" && (
                      <>
                        <span
                          style={{ ...checkStyle, top: "20.1%", left: "65%" }}
                        >
                          ✓
                        </span>
                        <span
                          style={{ ...previewStyle, top: "20.3%", left: "71%" }}
                        >
                          {othersText}
                        </span>
                      </>
                    )}

                    {/* D. Company Information */}
                    <span
                      style={{ ...previewStyle, top: "24%", left: "26.8%" }}
                    >
                      {parsedData.name}
                    </span>
                    <span
                      style={{
                        ...previewStyle,
                        top: "25.6%",
                        left: "26.8%",
                        fontSize: "10px",
                      }}
                    >
                      {parsedData.address}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "28.5%", left: "26.8%" }}
                    >
                      {contactPerson.name || parsedData.name}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "28.5%", left: "64.5%" }}
                    >
                      {parsedData.email}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "29.9%", left: "64.5%" }}
                    >
                      {parsedData.hp}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "34.4%", left: "26.8%" }}
                    >
                      {parsedData.technicalContact}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "35.8%", left: "26.8%" }}
                    >
                      {parsedData.email}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "35.8%", left: "64.5%" }}
                    >
                      {parsedData.hp}
                    </span>

                    {/* E. Type of Service */}
                    <span
                      style={{ ...previewStyle, top: "38.6%", left: "26.8%" }}
                    >
                      {capacity}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "38.6%", left: "64.5%" }}
                    >
                      {interconnection}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "40.3%", left: "26.8%" }}
                    >
                      {aEnd}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "40.3%", left: "64.5%" }}
                    >
                      {parsedData.id}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "43.8%", left: "26.8%" }}
                    >
                      {vlan}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "43.8%", left: "64.5%" }}
                    >
                      {ipAddress}
                    </span>

                    {/* F. Note */}
                    <span
                      style={{ ...previewStyle, top: "48.8%", left: "26.8%" }}
                    >
                      {signDate}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "48.8%", left: "64.5%" }}
                    >
                      {billingDate}
                    </span>
                    <span
                      style={{
                        ...previewStyle,
                        top: "51.8%",
                        left: "10.5%",
                        fontSize: "10px",
                      }}
                    >
                      {notes}
                    </span>

                    {/* G. Authorization */}
                    <span
                      style={{ ...previewStyle, top: "56.6%", left: "27.2%" }}
                    >
                      Dwiki Bagus Putranto
                    </span>
                    <span
                      style={{ ...previewStyle, top: "58%", left: "27.2%" }}
                    >
                      Provisioning
                    </span>
                    <span
                      style={{ ...previewStyle, top: "59.4%", left: "27.2%" }}
                    >
                      {signDate}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "56.6%", left: "64.5%" }}
                    >
                      {parsedData.name}
                    </span>
                    <span
                      style={{ ...previewStyle, top: "59.4%", left: "64.5%" }}
                    >
                      {signDate}
                    </span>
                  </>
                )}
              </div>
            </div>
            {/* ... Daftar ASF yang disimpan ... */}
          </div>
        </div>
      </div>
    </>
  );
};

export default AsfGeneratorPage;
