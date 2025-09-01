// app/components/pages/DashboardPage.tsx
import Image from "next/image"; // Impor komponen Image

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-800 mb-6">Dashboard</h1>
      <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
        {/* Gunakan Flexbox untuk menyejajarkan logo dan teks */}
        <div className="flex items-center gap-4">
          {/* Komponen Image untuk logo */}
          <Image
            src="/Logo-SDI.webp" // Ganti dengan path logo Anda di folder /public
            alt="Company Logo"
            width={60} // Atur lebar logo
            height={60} // Atur tinggi logo
            className="rounded-full" // Opsional: membuat logo menjadi bulat
          />
          <div>
            <h2 className="text-xl font-semibold text-gray-700">
              Sugeng Rawuh di DIMAS Tools
            </h2>
            <p className="mt-1 text-gray-500">Pilih alat dewe Cakk.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
