// File: app/api/maintenance-templates/route.js

import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function GET() {
  try {
    const templates = await prisma.maintenanceTemplate.findMany({
      orderBy: {
        indication: "asc",
      },
    });
    return NextResponse.json(templates);
  } catch (error) {
    console.error("Gagal mengambil template maintenance:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server" },
      { status: 500 }
    );
  }
}
