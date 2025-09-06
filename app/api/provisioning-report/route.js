// File: app/api/provisioning-report/route.js

import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function POST(request) {
  try {
    const { reportDate, entries } = await request.json();

    // 1. Cari pengguna pertama yang ada di database.
    let user = await prisma.user.findFirst();

    // 2. Jika tidak ada pengguna sama sekali, buat satu.
    if (!user) {
      user = await prisma.user.create({
        data: {
          email: `admin@sdi.net.id`,
          name: "Admin User",
          password: "default_password", // Akan di-hash nanti
          role: "ADMIN",
        },
      });
    }

    // 3. Gunakan ID dari pengguna yang ditemukan atau baru dibuat.
    const authorId = user.id;

    const reportEntries = Object.entries(entries || {}).flatMap(
      ([category, items]) =>
        (items || []).map((item) => ({
          category: category,
          customerId: item.customerId || "",
          customerName: item.customerName || "",
        }))
    );

    const dataToCreate = {
      reportDate: new Date(reportDate),
      authorId: authorId,
      entries: {
        create: reportEntries,
      },
    };

    const newReport = await prisma.dailyReport.create({
      data: dataToCreate,
      include: {
        entries: true,
      },
    });

    return NextResponse.json(newReport, { status: 201 });
  } catch (error) {
    console.error("--- ERROR DI DALAM API ---");
    console.error("Gagal membuat laporan provisioning:", error);
    console.error("--- AKHIR ERROR DI DALAM API ---");
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
