// File: app/components/pages/LoginPage.js

import { useState } from "react";
import Image from "next/image";

const LoginPage = ({ onLoginSuccess, setActivePage }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login gagal.");
      }

      showToast("Login berhasil!");
      onLoginSuccess(data.user); // Kirim data user ke komponen utama
    } catch (err) {
      setError(err.message);
      showToast(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const [toast, setToast] = useState({ show: false, message: "" });
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: "" }), 3000);
  };

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center p-4">
        <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 space-y-6">
          <div className="flex justify-center">
            <Image src="/Logo-SDI.webp" alt="SDI Logo" width={80} height={80} />
          </div>
          <h2 className="text-center text-2xl font-bold text-gray-800">
            Admin Panel Login
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md"
                placeholder="********"
              />
            </div>
            {error && (
              <p className="text-sm text-red-600 text-center">{error}</p>
            )}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium text-white bg-gray-800 hover:bg-gray-700 disabled:bg-gray-400"
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </button>
            </div>
          </form>
          <div className="text-center">
            <button
              onClick={() => setActivePage("dashboard")}
              className="font-medium text-sm text-blue-600 hover:text-blue-500"
            >
              Kembali ke Halaman Utama
            </button>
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

export default LoginPage;
