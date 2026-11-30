
function validasiJadwal(tanggalMulai, tanggalSelesai) {
    const sekarang = new Date().toISOString().split("T")[0];

    if (!tanggalMulai || !tanggalSelesai)
        return "Tanggal harus diisi!";

    if (tanggalMulai < sekarang)
        return "Tanggal peminjaman tidak boleh di masa lalu!";

    if (tanggalSelesai <= tanggalMulai)
        return "Tanggal selesai harus setelah tanggal mulai!";

    return "Jadwal peminjaman berhasil divalidasi!";
}

function validasiForm(event) {
    event.preventDefault();

    const mulai = document.getElementById("tanggalMulai").value;
    const selesai = document.getElementById("tanggalSelesai").value;

    const hasil = validasiJadwal(mulai, selesai);

    if (hasil !== "Jadwal peminjaman berhasil divalidasi!") {
        alert(hasil);
        return false;
    }

    alert("Pengajuan peminjaman berhasil!");
    return false;
}
