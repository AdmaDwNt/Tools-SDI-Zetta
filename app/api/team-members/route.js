// File: app/api/team-members/route.js

import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

// GET: Mengambil semua anggota tim
export async function GET() {
  try {
    const teamMembers = await prisma.teamMember.findMany({
      orderBy: {
        name: "asc",
      },
    });
    return NextResponse.json(teamMembers);
  } catch (error) {
    console.error("Gagal mengambil data tim:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// POST: Menambahkan anggota tim baru
export async function POST(request) {
  try {
    const { name, role } = await request.json();
    if (!name || !role) {
      return NextResponse.json(
        { message: "Nama dan peran wajib diisi" },
        { status: 400 }
      );
    }
    const newMember = await prisma.teamMember.create({
      data: {
        name,
        role,
      },
    });
    return NextResponse.json(newMember, { status: 201 });
  } catch (error) {
    if (error.code === "P2002") {
      // Kode error Prisma untuk unique constraint violation
      return NextResponse.json(
        { message: "Nama anggota tim sudah ada." },
        { status: 409 }
      );
    }
    console.error("Gagal menambahkan anggota tim:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
