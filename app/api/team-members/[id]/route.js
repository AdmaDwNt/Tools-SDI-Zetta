// File: app/api/logs/[id]/route.js

import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

// PUT: Memperbarui sebuah log
export async function PUT(request, { params }) {
  try {
    const id = parseInt(params.id);
    const data = await request.json();

    // Validasi sederhana
    if (!data.generatedOutput) {
      return NextResponse.json(
        { message: "Output tidak boleh kosong" },
        { status: 400 }
      );
    }

    const updatedLog = await prisma.activityLog.update({
      where: { id },
      data: {
        customerName: data.customerName,
        customerId: data.customerId,
        generatedOutput: data.generatedOutput,
      },
    });

    return NextResponse.json(updatedLog);
  } catch (error) {
    console.error("Gagal memperbarui log:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// DELETE: Menghapus sebuah log
export async function DELETE(request, { params }) {
  try {
    const id = parseInt(params.id);
    await prisma.activityLog.delete({
      where: { id },
    });
    return NextResponse.json({ message: "Log berhasil dihapus" });
  } catch (error) {
    console.error("Gagal menghapus log:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
