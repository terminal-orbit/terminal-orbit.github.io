## Orbit Desktop 1.1.0

Orbit kini langsung membuka **Beranda**. Lihat perkembangan portofolio, komposisi aset, dan Sorotan Makro sebelum masuk ke Chart.

- **Portofolio dan kas.** Catat saldo awal, setoran, dan penarikan. Lihat setoran bersih per mata uang dan bandingkan catatan tahunan.
- **Laporan investasi.** Pilih titik pada grafik bulanan untuk melihat rincian. Pada akhir kuartal, lihat hasil per bulan dan kontribusi tiap aset jika data lengkap. Grafik bulanan tidak memasukkan kas. Hasil investasi mencakup perubahan kurs dan belum memperhitungkan dividen.
- **Riwayat transaksi.** Cari berdasarkan ticker, catatan, atau rentang tanggal. Tinjau biaya, total pembelian dan penjualan, serta frekuensi pembelian.
- **Sorotan Makro.** Artikel yang muncul di Global dan Indonesia ditampilkan sekali di tab Semua.
- **Chart.** Agenda tetap tersedia. Atur visibilitas garis rata-rata beli dan penanda transaksi di bagian bawah chart.

### Pembaruan dari versi sebelumnya

Jika menggunakan v1.0.0 atau lebih lama, tutup Orbit dan pasang v1.1.0 secara manual. Untuk rilis berikutnya, klik nomor versi dan pilih **Unduh dan instal**. Orbit memeriksa ukuran dan SHA-256 sebelum membuka installer dan menutup aplikasi.

Data portofolio tersimpan lokal di perangkat. Ketersediaan harga, kurs, dan berita bergantung pada sumber data.

### Windows x64

Unduh `Orbit.Setup.1.1.0.exe`. Installer belum ditandatangani secara digital. Jalankan perintah berikut di PowerShell dan cocokkan hasilnya sebelum memasang.

~~~powershell
Get-FileHash "$HOME\Downloads\Orbit.Setup.1.1.0.exe" -Algorithm SHA256
~~~

SHA-256

~~~text
485476C8B2BEB6862093E8B50AC9AF0E8AEFF7585644E3F18966E55F5E567390
~~~
