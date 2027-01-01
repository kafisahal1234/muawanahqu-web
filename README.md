# muawanahqu.com

Halaman depan Pondok Tahfidz Modern Kampung Qur’an Al Muawanah (MuawanahQu), dilayani lewat GitHub Pages.

- Halamannya: Beranda (`index`), `smp`, `sma`, `kehidupan`, `biaya`, `daftar`. Semua dibuat oleh `python3 src/build.py` dari kerangka `src/kerangka.html`, potongan `src/bagian/`, dan data di `src/build.py` (daftar `halaman`). Jangan mengubah berkas `.html` di akar dengan tangan. Begitu perubahan di `src/` atau `assets/` masuk `main`, GitHub menjalankannya sendiri (`.github/workflows/susun.yml`).
- Alamatnya tanpa `.html` (muawanahqu.com/smp), dilayani begitu oleh GitHub Pages.
- Tampilan di `assets/situs.css`, gerakan di `assets/situs.js`. Setelah mengubahnya, jalankan perintah di atas lagi supaya nomor berkasnya ikut baru.
- Alamat formulir SMP dan SMA: `DAFTAR_SMP` dan `DAFTAR_SMA` di `src/build.py`.
- Pustaka di `assets/pustaka/`: GSAP (lisensi gratis GSAP) dan Lenis (MIT). Huruf Source Serif 4 dan Plus Jakarta Sans (OFL).
- Foto dan video Instagram: simpan di `assets/ig/`, lalu isi daftar `sorotan` di `src/build.py`. Selama daftarnya kosong, bagian itu tidak tampil.
- Aplikasi pondok ada di https://login.muawanahqu.com

Dipasang lewat GitHub Pages (Deploy from a branch: main, / root) dengan domain muawanahqu.com.

`sw.js` hanya membersihkan sisa aplikasi yang dulu terbuka di domain ini. Jangan dihapus.

Video di `assets/video/`: cuplikan kegiatan tanpa suara (urutannya di `klip_skill` pada `src/build.py`) dan `sambutan-mudir.mp4`.

## Mau mengubah apa, buka berkas mana

| Yang diubah | Berkas |
|---|---|
| Biaya | `fees` dan `JUMLAH_BIAYA` di `src/build.py`; SPP juga di `src/bagian/biaya-ringkas.html` dan `faq` |
| Jadwal dan pengumuman gelombang | `waves` dan `PROMO` di `src/build.py` |
| Visi | `src/bagian/visi.html` |
| Misi, program, alasan, jadwal harian, tanya jawab | `misi`, `skills` (SMP), `progs` (SMA), `why`, `daily`, `faq` di `src/build.py` |
| Nomor WhatsApp | `WA` dan `faq` di `src/build.py`, lalu kaki halaman di `src/kerangka.html` |
| Peta, tautan formulir | `MAPS`, `DAFTAR_SMP`, `DAFTAR_SMA` di `src/build.py` |
| Foto | ganti berkas bernama sama di `assets/` |
| Menu atas, menu bawah, kaki halaman | `src/kerangka.html` |

Formulir pendaftaran dan aplikasi ada di repo lain: https://github.com/kafisahal1234/muawanahku
