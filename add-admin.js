// File: add-admin.js (Versi Final Perbaikan)
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  // --- TENTUKAN KREDENSIAL DI SINI ---
  const targetEmail = "adm.dimasduwianto@gmail.com"; // Email yang ingin Anda gunakan
  const newPassword = "@#Dimas_Duwianto12345|"; // Password baru Anda
  const obsoleteEmail = "admin@sdi.net.id"; // Email lama yang akan dihapus

  // Hash password baru
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  // 1. Cari user lama yang akan dihapus
  const obsoleteUser = await prisma.user.findUnique({
    where: { email: obsoleteEmail },
  });

  if (obsoleteUser) {
    console.log(
      `Menemukan user lama: '${obsoleteEmail}'. Menghapus data terkait...`
    );

    // Hapus DailyReportEntries yang terhubung ke DailyReports dari user lama
    await prisma.dailyReportEntry.deleteMany({
      where: { report: { authorId: obsoleteUser.id } },
    });
    console.log("-> Entri laporan harian terhapus.");

    // Hapus DailyReports dari user lama
    await prisma.dailyReport.deleteMany({
      where: { authorId: obsoleteUser.id },
    });
    console.log("-> Laporan harian terhapus.");

    // Putuskan hubungan ActivityLogs dari user lama (set userId ke null)
    await prisma.activityLog.updateMany({
      where: { userId: obsoleteUser.id },
      data: { userId: null },
    });
    console.log("-> Log aktivitas diputuskan hubungannya.");

    // Sekarang aman untuk menghapus user lama
    await prisma.user.delete({ where: { id: obsoleteUser.id } });
    console.log(`User lama '${obsoleteEmail}' berhasil dihapus.`);
  }

  // 2. Perbarui akun target dengan password baru
  const targetUser = await prisma.user.findUnique({
    where: { email: targetEmail },
  });

  if (targetUser) {
    const updatedUser = await prisma.user.update({
      where: { email: targetEmail },
      data: {
        password: hashedPassword,
        name: "Dimas", // Memastikan nama juga terupdate
        role: "ADMIN", // Memastikan perannya adalah ADMIN
      },
    });
    console.log(`\nAdmin user '${targetEmail}' berhasil diperbarui:`);
    console.log(updatedUser);
  } else {
    console.error(
      `\nError: User target '${targetEmail}' tidak ditemukan di database.`
    );
  }
}

main()
  .catch((e) => {
    console.error("\nTerjadi error:", e.message);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
