// File: app/api/logs/route.js

import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

// Handler untuk metode POST (Menyimpan log baru)
export async function POST(request) {
  try {
    const data = await request.json();

    // Validasi data dasar
    if (!data.toolUsed || !data.generatedOutput) {
      return NextResponse.json(
        { message: "toolUsed dan generatedOutput wajib diisi" },
        { status: 400 }
      );
    }

    // Cari pengguna pertama yang ada, atau buat jika tidak ada
    let user = await prisma.user.findFirst();
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: `default-user@sdi.net.id`,
          name: "Default User",
          role: "USER",
        },
      });
    }

    const newLog = await prisma.activityLog.create({
      data: {
        toolUsed: data.toolUsed,
        rawData: data.rawData,
        generatedOutput: data.generatedOutput,
        customerName: data.customerName,
        customerId: data.customerId,
        userId: user.id, // Menghubungkan log dengan pengguna
      },
    });

    return NextResponse.json(newLog, { status: 201 }); // 201 Created
  } catch (error) {
    console.error("Gagal menyimpan log:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Handler untuk metode GET (Mengambil semua log)
export async function GET() {
  try {
    const logs = await prisma.activityLog.findMany({
      orderBy: {
        timestamp: "desc", // Tampilkan dari yang terbaru
      },
    });
    return NextResponse.json(logs, { status: 200 });
  } catch (error) {
    console.error("Gagal mengambil log:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server" },
      { status: 500 }
    );
  }
}
