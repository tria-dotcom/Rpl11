
function validasiJadwal(tanggalMulai, tanggalSelesai) {
    const mulai = new Date(tanggalMulai);
    const selesai = new Date(tanggalSelesai);
    const sekarang = new Date();

    if (!tanggalMulai || !tanggalSelesai) {
        return "Tanggal harus diisi!";
    }

    if (mulai < sekarang) {
        return "Tanggal peminjaman tidak boleh di masa lalu!";
    }

    if (selesai <= mulai) {
        return "Tanggal selesai harus setelah tanggal mulai!";
    }

    return "Jadwal peminjaman berhasil divalidasi!";
}

console.log(
    validasiJadwal("2026-12-05", "2026-12-06")
);
module.exports = validasiJadwal;