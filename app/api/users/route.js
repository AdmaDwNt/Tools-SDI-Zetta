import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma"; // Sesuaikan path jika perlu

export async function GET(request) {
  try {
    // Menggunakan Prisma Client untuk mengambil semua data user dari database
    const users = await prisma.user.findMany({
      include: {
        posts: true, // Sertakan juga semua post yang dimiliki oleh user
      },
    });

    // Mengirim data sebagai response JSON
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    console.error("Gagal mengambil data user:", error);
    return NextResponse.json(
      { message: "Terjadi kesalahan pada server" },
      { status: 500 }
    );
  }
}
