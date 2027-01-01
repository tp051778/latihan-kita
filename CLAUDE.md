# Aturan rilis (wajib, untuk semua sesi Claude)

Cloudflare Pages gratis hanya 500 build per bulan. Karena itu app tayang **dua kali sehari** (sekitar 13.00 dan 19.47 WIB), kecuali hotfix.

## Kerja biasa (fitur baru, perapian, teks, tampilan)

1. Kerja di branch `antrian`, bukan `main`: `git fetch origin && git checkout antrian && git merge -m "[CF-Pages-Skip] ambil main" origin/main`
2. Tes seperti biasa (tidak boleh buggy, tidak sinkron, atau tidak aman).
3. **Setiap** commit diawali `[CF-Pages-Skip]`, lalu `git push origin antrian`. Tidak ada build, tidak ada preview.
4. Jangan bilang "sudah tayang". Bilang "masuk antrian, tayang otomatis di jadwal berikutnya (sekitar 13.00 atau 19.47 WIB)".

Yang masuk `antrian` harus siap tayang. Kalau belum selesai, simpan di branch lain (commit juga diawali `[CF-Pages-Skip]`).
Kalau butuh SQL baru, app harus tetap jalan sebelum SQL itu dijalankan, dan sebaliknya.

## Hotfix (boleh langsung ke `main`)

Hanya kalau: app rusak, kosong, atau tidak bisa login; data salah, hilang, atau tidak sinkron; celah keamanan;
link tamu atau usher rusak (terutama dekat acara); atau pemilik app sendiri minta "tayangkan sekarang".
Fitur baru dan kosmetik bukan hotfix.

Caranya: dari `main` terbaru, commit diawali `Hotfix:` (tanpa `[CF-Pages-Skip]`), push sekali ke `main`,
lalu gabungkan `main` ke `antrian` (commit gabungnya diawali `[CF-Pages-Skip]`).

## Rilis terjadwal

Dijalankan jadwal otomatis dua kali sehari: `antrian` digabung ke `main` dengan commit `Rilis harian <tanggal>`. Sesi lain tidak perlu melakukannya.
