# Orbit Desktop

**Seluruh pasar, dalam satu pandangan.**

Orbit adalah aplikasi portofolio dan charting untuk Windows. Buka Beranda untuk melihat pertumbuhan aset, arus kas, dan berita makro. Susun watchlist lintas pasar, bandingkan saham dengan indeks acuannya, lalu tandai level harga yang perlu dipantau.

[**Unduh Orbit untuk Windows x64**](https://github.com/SuryaAssistant/orbit-desktop/releases/latest) · [Catatan rilis](https://github.com/SuryaAssistant/orbit-desktop/releases) · [Laporkan masalah](https://github.com/SuryaAssistant/orbit-desktop/issues)

![Orbit Midnight menampilkan IHSG, indikator dan watchlist](ihsg.png)

*Contoh tampilan Orbit Midnight. Angka dalam gambar bukan data terkini.*

## Orbit Desktop v1.1.0

- **Beranda** menampilkan perkembangan portofolio, alokasi aset, dan sorotan makro. Pilih **Chart** untuk membuka grafik dan **Home** untuk kembali.
- **Kas** mencatat saldo awal, setoran, dan penarikan secara terpisah dari hasil investasi. Buka Pola setoran untuk membandingkan catatan per tahun.
- **Nilai investasi bulanan** menampilkan hingga 12 bulan selesai tanpa kas. Pilih akhir kuartal untuk melihat kontribusi per aset jika data lengkap. Hasil mencakup perubahan kurs dan belum memasukkan dividen.
- **Pencarian transaksi** mendukung ticker, catatan, dan rentang tanggal. Buka total hasil pencarian untuk melihat pembelian dan penjualan per mata uang.

- **Portofolio lintas pasar** menampilkan nilai dalam rupiah dan dolar, komposisi aset, serta laba/rugi harian dan sejak awal.
- **Riwayat transaksi** mendukung input jumlah unit atau nominal. Orbit mencari harga dan kurs historis sesuai tanggal jika tersedia. Periksa harga eksekusi sebelum menyimpan.
- **Penanda di chart** menunjukkan pembelian, penjualan, dan garis harga rata-rata. Masing-masing tampilan bisa disembunyikan.
- **Pembaruan harga** mengambil NAB reksa dana dan kurs tanpa perlu membuka chart satu per satu. Chart cadangan BTCUSD diberi label Offline saat koneksi terputus.

## Fitur lainnya

- **Orbit Agenda** menyatukan jadwal aset dalam daftar pantau. Buka penanda di chart untuk melihat detail, sumber, dan pilihan pengingat. Pengingat berjalan selama Orbit terbuka.
- **Kalender sesuai aset** menampilkan jadwal dividen dan estimasi laporan emiten, rapat BI, FOMC untuk saham AS dan kripto, serta pendanaan kontrak dan jatuh tempo opsi kripto jika tersedia.
- **Berita** kini punya tab tersendiri dengan estimasi nada judul. Label Bullish, Bearish, dan Netral berbasis kata kunci dan tidak memprediksi pergerakan harga.
- **IHSG** bisa dicari dengan IDX:COMPOSITE. Pilihan harian dari ANCI beralih ke Yahoo Finance.
- Orbit menampilkan ikon pembaruan di samping versi. Pilih ikon untuk memeriksa rilis terbaru.

## Instalasi

1. Buka [rilis terbaru](https://github.com/SuryaAssistant/orbit-desktop/releases/latest) dan unduh installer Orbit Setup berformat .exe.
2. Periksa SHA-256 file dengan PowerShell. Sesuaikan nama file jika versi berubah.

   ~~~powershell
   Get-FileHash "$HOME\Downloads\Orbit.Setup.1.1.0.exe" -Algorithm SHA256
   ~~~

3. Cocokkan hasilnya dengan [catatan rilis v1.1.0](https://github.com/SuryaAssistant/orbit-desktop/releases/tag/v1.1.0). Versi 1.1.0 belum ditandatangani secara digital. Jangan jalankan file jika nilainya berbeda.
4. Jalankan installer dan ikuti petunjuknya. Python dan Node.js sudah disertakan.

Gunakan Windows x64 dengan koneksi internet untuk harga, berita, dan pemeriksaan pembaruan.

## Mulai dalam lima langkah

1. **Pilih pasar.** Klik ticker di kiri atas, cari simbol seperti IHSG, BBCA, AAPL atau BTCUSDT, lalu pilih penyedia data.
2. **Susun watchlist.** Klik tanda plus pada hasil pencarian. Seret simbol untuk mengubah urutan.
3. **Bandingkan tren.** Gunakan Series Compare untuk melihat pergerakan dua aset. [Lihat contoh AAPL dan S&P 500](compare.png).
4. **Tandai chart.** Pilih alat gambar di kiri. Tahan Ctrl untuk menempelkan titik ke harga OHLC. Klik indikator terpasang untuk mengubah pengaturan atau gunakan ikon mata untuk menyembunyikannya.
5. **Pasang alert.** Pilih kondisi dan harga. Biarkan Orbit terbuka agar pemantauan berjalan.

Tema Orbit Midnight, Original, dan Daylight dapat dipilih dari bar atas. Preferensi dan gambar tersimpan lokal di profil aplikasi.

## Data dan batasan

- Ketersediaan data, keterlambatan, dan riwayat harga berbeda menurut penyedia. Periksa status di dekat ticker.
- Beberapa indikator dapat ditumpuk pada chart harga. Satu panel osilator aktif dalam satu waktu.
- BTC.D dan USDT.D menggunakan data berkala. USDT.D dihitung dari estimasi rasio kapitalisasi USDT terhadap total pasar kripto.

## Pembaruan dan bantuan

Orbit memeriksa GitHub Releases saat dibuka dan setiap enam jam. Klik nomor versi di samping logo untuk memeriksa secara manual. Dari v1.0.0 atau lebih lama, pasang v1.1.0 secara manual. Untuk rilis berikutnya, pilih **Unduh dan instal** di Orbit. Orbit memeriksa ukuran dan SHA-256 sebelum membuka installer dan menutup aplikasi. Jika verifikasi belum tersedia, coba lagi nanti.

Saat membuat [laporan bug](https://github.com/SuryaAssistant/orbit-desktop/issues/new), cantumkan versi Orbit, versi Windows, simbol, sumber data, timeframe, serta langkah untuk mengulangi masalah. Jangan sertakan token, kredensial, atau informasi pribadi.

Repositori ini berisi situs statis [Orbit](https://terminal-orbit.github.io/) dan dokumentasi publik. Installer masih tersedia melalui GitHub Releases di SuryaAssistant/orbit-desktop.
