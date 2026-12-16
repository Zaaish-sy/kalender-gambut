# Kalender Panas Risiko Gambut Sabangau

UAS Sistem Informasi Kehutanan. Konsep 5: heatmap kalender risiko harian untuk pengelola.
Bukan alat peringatan resmi.

## Menjalankan
    npm install
    npm run dev

## Tangkapan layar
Aplikasi: https://kalender-gambut.vercel.app

![Halaman kalender](docs/kalender.png)
![Halaman data dan imputasi](docs/data.png)
![Halaman metodologi](docs/metodologi.png)

## Ringkasan
RMSE / MAPE (10% data disembunyikan, 30 ulangan):

| Variabel | Interpolasi linier | Rata-rata bergerak |
|---|---|---|
| Muka air tanah | 0,0311 / 2,15% | 0,0428 / 3,72% |
| Kelembapan tanah | 1,4627 / 1,71% | 2,1558 / 2,64% |
| Curah hujan | 0,0179 / 869% | 0,0156 / 762% |
| Suhu | 1,2599 / 2,86% | 1,2015 / 2,75% |

Interpolasi linier terbaik untuk muka air dan kelembapan tanah. Rata-rata bergerak sedikit lebih baik
untuk hujan dan suhu. MAPE hujan tidak bermakna karena nilainya mendekati nol.

**Klasifikasi** (muka air tanah, m): Rendah ≥ −0,4; Sedang < −0,4; Tinggi < −0,65; Ekstrem < −0,9.
Naik satu tingkat bila kelembapan tanah < 40 dan tidak ada hujan 3 hari.

**Keterbatasan:** ambang selain −0,4 m belum divalidasi, data tanpa tanggal, satuan hujan tidak
tercantum, proyeksi hanya ekstrapolasi tren muka air.

## Sumber dan pustaka
- Data Sabangau dari dosen
- React, Vite, lucide-react, font Plus Jakarta Sans (Google Fonts)
- Mahdiyasa dkk. (2025), doi:10.1016/j.ecoinf.2025.103532; Taufik dkk. (2022)
- github.com/mellygsln/peatfr (acuan alur, kode tidak disalin)
- Syam'ani (2025), Vol. 1, ULM Press
- Dibuat dengan bantuan AI (Claude)
