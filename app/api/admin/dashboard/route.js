// File: app/api/admin/dashboard/route.js

import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function GET() {
  try {
    // Ambil 5 log aktivitas terbaru
    const recentLogs = await prisma.activityLog.findMany({
      take: 5,
      orderBy: {
        timestamp: "desc",
      },
      include: {
        user: {
          select: { name: true },
        },
      },
    });

    // Hitung total log
    const totalLogs = await prisma.activityLog.count();

    // Hitung total anggota tim
    const totalTeamMembers = await prisma.teamMember.count();

    // Hitung total template
    const totalMaintenanceTemplates = await prisma.maintenanceTemplate.count();
    const totalMessageTemplates = await prisma.messageTemplate.count();

    const data = {
      recentLogs,
      stats: {
        totalLogs,
        totalTeamMembers,
        totalTemplates: totalMaintenanceTemplates + totalMessageTemplates,
      },
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error("Gagal mengambil data dashboard:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server" },
      { status: 500 }
    );
  }
}
