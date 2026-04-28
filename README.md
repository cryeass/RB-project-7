# Tracely - Sistem Monitoring Skripsi

Tracely adalah platform manajemen dan monitoring skripsi yang menghubungkan Mahasiswa dan Dosen Pembimbing secara real-time. Sistem ini dirancang untuk mempermudah pelacakan progres, manajemen tugas harian mahasiswa, serta proses revisi yang lebih terstruktur.

## Fitur Utama

### Untuk Mahasiswa
- **Kelola Tugas**: Manajemen to-do list harian terkait penelitian.
- **Tracking Skripsi**: Visualisasi progres skripsi dari Draft hingga ACC.
- **Upload Revisi**: Pengiriman draf skripsi langsung ke dosen pembimbing.
- **Lihat Deadline**: Monitoring tenggat waktu pengerjaan.

### Untuk Dosen
- **Monitoring Progress**: Melihat daftar mahasiswa bimbingan dan tahap pengerjaan mereka.
- **Feedback Real-time**: Memberikan masukan langsung pada draf yang diunggah.
- **ACC Skripsi**: Memberikan persetujuan final secara digital.

## Teknologi
- **Frontend**: HTML5, Tailwind CSS (via CDN), FontAwesome.
- **Backend/Logic**: Vanilla JavaScript (ES6+).
- **Storage**: Browser LocalStorage (untuk simulasi persistensi data).

## Panduan Penggunaan
1. Buka `index.html` di browser pilihan Anda.
2. Gunakan salah satu email mahasiswa yang terdaftar (misal: `satriorahardainto@gmail.com`) untuk masuk sebagai Mahasiswa.
3. Gunakan tombol **Login Dosen** dengan password `dosen` untuk masuk sebagai Dosen (Dr. Andi).
4. Data akan tersimpan di browser Anda selama cache tidak dihapus.

---

## Daftar Mahasiswa Terdaftar
| Nama | NIM | Email |
|------|-----|-------|
| Satrio Rahardainto | 20221070311469 | satriorahardainto@gmail.com |
| Ahmad Rizky | 202310370311001 | ahmadrizky01@gmail.com |
| Siti Aisyah | 202310370311002 | sitiaisyah02@gmail.com |
| Budi Santoso | 202210370311003 | budisantoso03@gmail.com |
| Dewi Lestari | 202110370311004 | dewilestari04@gmail.com |
| Rizal Pratama | 202010370311005 | rizalpratama05@gmail.com |

---

## Laporan Pengujian (Aspek Kualitas - Daily Project 6)

Berikut adalah hasil pengujian aplikasi Tracely berdasarkan aspek kualitas yang telah ditentukan:

| No | Aspek Kualitas | Skenario Pengujian | Hasil yang Diharapkan | Status |
|----|----------------|-------------------|-----------------------|--------|
| 1 | **Functionality** | Login sebagai Mahasiswa (Satrio/Lainnya) | Berhasil masuk dan menampilkan nama yang sesuai | ✅ Pass |
| 2 | **Functionality** | Login sebagai Dosen | Berhasil masuk dan melihat daftar 6 mahasiswa | ✅ Pass |
| 3 | **Functionality** | Dark/Light Mode Toggle | Tema berubah secara real-time dan tersimpan | ✅ Pass |
| 4 | **Functionality** | Memberikan feedback spesifik NIM | Status mahasiswa yang dituju terupdate otomatis | ✅ Pass |
| 5 | **Usability** | Navigasi menu samping (Sidebar) | Berpindah antar halaman dengan lancar tanpa reload | ✅ Pass |
| 6 | **Usability** | Responsivitas tampilan | Tampilan menyesuaikan dengan baik di berbagai ukuran layar | ✅ Pass |
| 7 | **Reliability** | Persistensi Tema & Data | Pilihan mode malam tetap aktif setelah refresh | ✅ Pass |
| 8 | **Performance** | Kecepatan loading halaman | Halaman termuat dalam < 1 detik karena menggunakan vanilla JS | ✅ Pass |

## Link Informasi
- **Repository**: [Github RB-project-7](https://github.com/cryeass/RB-project-7.git)
- **Live Demo**: [Publish Web](https://cryeass.github.io/RB-project-7/) (Opsional: Via GitHub Pages)

---
*Proyek ini dikembangkan untuk memenuhi tugas Daily Project 7.*
