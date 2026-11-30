
function kirimNotifikasi(nama, ruangan, tanggal) {
    if (!nama || !ruangan || !tanggal) {
        return "Data peminjaman belum lengkap!";
    }

    return `Halo ${nama}, peminjaman ${ruangan} pada tanggal ${tanggal} berhasil diajukan!`;
}

console.log(
    kirimNotifikasi("Tria", "Ruang 101", "2026-12-05")
);
