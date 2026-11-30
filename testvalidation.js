
const assert = require("assert");
const validasiJadwal = require("./validation.js");

console.log("=== TEST VALIDASI JADWAL ===");

// Test 1: Tanggal kosong
assert.strictEqual(
    validasiJadwal("", ""),
    "Tanggal harus diisi!"
);
console.log("Test 1 berhasil: Tanggal kosong");

// Test 2: Tanggal masa lalu
assert.strictEqual(
    validasiJadwal("2020-01-01", "2020-01-02"),
    "Tanggal peminjaman tidak boleh di masa lalu!"
);
console.log("Test 2 berhasil: Tanggal masa lalu");

// Test 3: Tanggal selesai sebelum mulai
assert.strictEqual(
    validasiJadwal("2026-12-10", "2026-12-05"),
    "Tanggal selesai harus setelah tanggal mulai!"
);
console.log("Test 3 berhasil: Urutan tanggal");

// Test 4: Jadwal valid
assert.strictEqual(
    validasiJadwal("2026-12-05", "2026-12-06"),
    "Jadwal peminjaman berhasil divalidasi!"
);
console.log("Test 4 berhasil: Jadwal valid");

console.log("=== SEMUA TEST SELESAI ===");
