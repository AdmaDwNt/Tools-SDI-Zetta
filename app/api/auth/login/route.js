// File: app/api/auth/login/route.js

import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
// Untuk keamanan password di masa depan, Anda perlu install bcryptjs
// import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email dan password wajib diisi." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    // PENTING: Pengecekan password ini TIDAK AMAN untuk produksi.
    // Ini hanya untuk development. Nanti kita harus menggantinya dengan bcrypt.
    // const isPasswordValid = user && await bcrypt.compare(password, user.password);
    const isPasswordValid = user && password === user.password;

    if (!user || !isPasswordValid) {
      return NextResponse.json(
        { message: "Email atau password salah." },
        { status: 401 }
      );
    }

    // Jika login berhasil, kirim data user (tanpa password)
    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json({ user: userWithoutPassword });
  } catch (error) {
    console.error("Login API Error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
