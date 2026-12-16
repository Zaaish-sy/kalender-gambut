export default function Methodology() {
  return (
    <article className="panel prose">
      <p>
        Data berasal dari 192 pengamatan harian lahan gambut Sabangau,
        Kalimantan Tengah, yang dibagikan dosen dalam format CSV. Data tidak
        memiliki tanggal, sehingga kalender disusun per blok tujuh hari
        berdasarkan nomor hari.
      </p>
      <p>
        Nilai hilang diisi dengan interpolasi linier atau rata-rata bergerak
        berjendela ±3 hari. Keduanya diuji dengan menyembunyikan 10% nilai yang
        diketahui, diulang 30 kali dengan biji acak tetap, lalu dihitung RMSE
        dan MAPE. MAPE melewati nilai nol.
      </p>
      <p>
        Muka air tanah diproyeksikan 4 hari ke depan dengan regresi linier atas
        14 hari terakhir, dipilih karena sederhana, mudah dijelaskan, dan
        mengikuti kecenderungan terbaru. Proyeksi hanya memakai muka air tanah.
      </p>
      <h2>Asumsi dan keterbatasan</h2>
      <p>
        Ambang −0,4 m mengacu pada PP No. 57 Tahun 2016. Batas −0,65 m, −0,9 m,
        dan kelembapan 40 adalah pilihan rancangan yang belum divalidasi dengan
        kejadian kebakaran. Seluruh data berada di bawah −0,4 m, sehingga kelas
        Rendah tidak muncul. Satuan curah hujan tidak tercantum pada data. Suhu
        belum dipakai dalam klasifikasi. Proyeksi tidak memperhitungkan hujan
        yang akan datang.
      </p>
      <p>
        <strong>
          Aplikasi ini adalah tugas kuliah, bukan alat peringatan resmi.
        </strong>{" "}
        Untuk keputusan lapangan, gunakan informasi dari instansi berwenang.
      </p>
      <h2>Rujukan</h2>
      <ul>
        <li>
          Mahdiyasa dkk. (2025), Ecological Informatics,
          doi:10.1016/j.ecoinf.2025.103532.
        </li>
        <li>Taufik dkk. (2022), Agricultural and Forest Meteorology.</li>
        <li>
          Paket peatfr, github.com/mellygsln/peatfr (dipelajari sebagai acuan
          alur, kode tidak disalin).
        </li>
        <li>
          Syam’ani (2025), Pemrosesan Citra Penginderaan Jauh Berbasis Python
          dan Google Earth Engine, Vol. 1, ULM Press, Bab III.
        </li>
        <li>Pustaka: React, Vite, lucide-react. Font: Plus Jakarta Sans (Google Fonts).</li>
      </ul>
    </article>
  );
}
