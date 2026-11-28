/* DataNusa — angka-angka Indonesia.
   Semua angka bersumber dari Badan Pusat Statistik (BPS) kecuali
   disebut lain. Setiap angka di situs ini menampilkan sumber dan
   tahunnya. Populasi provinsi dibulatkan ke 0,1 juta jiwa. */
'use strict';

var DATA = {
  meta: {
    country: 'Indonesia',
    referenceYear: 2024,
    updated: 'November 2026',
    note: 'Angka dibulatkan untuk keterbacaan; lihat sumber di tiap kartu.'
  },

  overview: [
    { label: 'Penduduk', value: '281,6 jt', sub: 'jiwa, pertengahan 2024', source: 'BPS, 2024' },
    { label: 'PDB', value: 'Rp22.139 T', sub: 'harga berlaku, 2024', source: 'BPS, 2024' },
    { label: 'Pertumbuhan ekonomi', value: '5,03%', sub: 'y-on-y, 2024', source: 'BPS, 2024' },
    { label: 'PDB per kapita', value: 'Rp78,6 jt', sub: 'US$4.960, 2024', source: 'BPS, 2024' },
    { label: 'Inflasi', value: '1,57%', sub: 'y-on-y Desember 2024', source: 'BPS, 2024' },
    { label: 'Tingkat kemiskinan', value: '8,57%', sub: '24,06 jt jiwa, Sep 2024', source: 'BPS, 2024' },
    { label: 'Pengangguran terbuka', value: '4,91%', sub: '7,47 jt jiwa, Agu 2024', source: 'BPS, Sakernas 2024' },
    { label: 'Indeks Pembangunan Manusia', value: '75,02', sub: 'kategori tinggi, 2024', source: 'BPS, 2024' }
  ],

  growth: [
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 }
  ],

  poverty: [
    { year: 2019, value: 9.22 },
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 }
  ],

  inflation: [
    { year: 2019, value: 2.72 },
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 }
  ],

  unemployment: [
    { year: 2019, value: 5.28 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 }
  ],

  gdpSectors: [
    { name: 'Industri pengolahan', share: 18.67 },
    { name: 'Perdagangan', share: 13.03 },
    { name: 'Pertanian, kehutanan, perikanan', share: 12.91 },
    { name: 'Konstruksi', share: 9.48 },
    { name: 'Pertambangan dan penggalian', share: 8.14 },
    { name: 'Transportasi dan pergudangan', share: 5.31 },
    { name: 'Informasi dan komunikasi', share: 4.11 },
    { name: 'Sektor lainnya', share: 28.35 }
  ],

  ageGroups: [
    { name: '0–14 tahun', share: 23.9 },
    { name: '15–64 tahun (usia kerja)', share: 69.0 },
    { name: '65 tahun ke atas', share: 7.1 }
  ],

  islands: [
    { name: 'Jawa', population: 156.9 },
    { name: 'Sumatera', population: 61.9 },
    { name: 'Sulawesi', population: 20.8 },
    { name: 'Kalimantan', population: 17.5 },
    { name: 'Bali dan Nusa Tenggara', population: 15.6 },
    { name: 'Maluku dan Papua', population: 9.2 }
  ],

  health: [
    { label: 'Angka harapan hidup', value: '74,23 th', sub: 'rata-rata umur yang diharapkan, 2024', source: 'BPS, 2024' },
    { label: 'Prevalensi stunting balita', value: '19,8%', sub: 'Survei Kesehatan Indonesia, 2024', source: 'Kemenkes / SKI, 2024' },
    { label: 'Angka kematian bayi', value: '16,4', sub: 'per 1.000 kelahiran hidup, 2023', source: 'BPS, 2023' },
    { label: 'Angka kematian ibu', value: '189', sub: 'per 100.000 kelahiran hidup, 2020', source: 'BPS, Sensus Penduduk 2020' },
    { label: 'Rasio gini', value: '0,379', sub: 'ketimpangan pengeluaran, Sep 2024', source: 'BPS, 2024' },
    { label: 'Cakupan JKN', value: '98%', sub: 'penduduk terdaftar jaminan kesehatan, 2024', source: 'BPJS Kesehatan, 2024' }
  ],

  education: [
    { label: 'Rata-rata lama sekolah', value: '9,05 th', sub: 'penduduk usia 25 tahun ke atas, 2024', source: 'BPS, 2024' },
    { label: 'Harapan lama sekolah', value: '13,21 th', sub: 'anak usia 7 tahun, 2024', source: 'BPS, 2024' },
    { label: 'Angka melek huruf', value: '96,36%', sub: 'penduduk usia 15 tahun ke atas, 2024', source: 'BPS, 2024' },
    { label: 'Anggaran pendidikan', value: 'Rp665 T', sub: 'APBN 2024 (mandat 20%)', source: 'Kemenkeu, APBN 2024' },
    { label: 'Indeks Pembangunan Manusia', value: '75,02', sub: 'dimensi pendidikan, kesehatan, ekonomi, 2024', source: 'BPS, 2024' },
    { label: 'Penduduk usia 15+ tamat SMA', value: '36,4%', sub: 'pendidikan tertinggi, 2024', source: 'BPS, Susenas 2024' }
  ],

  trade: [
    { label: 'Ekspor', value: 'US$264,7 M', sub: 'nilai ekspor barang, 2024', source: 'BPS, 2024' },
    { label: 'Impor', value: 'US$233,7 M', sub: 'nilai impor barang, 2024', source: 'BPS, 2024' },
    { label: 'Neraca perdagangan', value: 'US$31,0 M', sub: 'surplus, 2024', source: 'BPS, 2024' },
    { label: 'Angkatan kerja', value: '152,1 jt', sub: 'jiwa, Agustus 2024', source: 'BPS, Sakernas 2024' },
    { label: 'Penduduk bekerja', value: '144,6 jt', sub: 'jiwa, Agustus 2024', source: 'BPS, Sakernas 2024' },
    { label: 'Pekerja informal', value: '59,2%', sub: 'dari penduduk bekerja, Agu 2024', source: 'BPS, Sakernas 2024' }
  ],

  /* Populasi provinsi 2024 (juta jiwa, dibulatkan 0,1). Sumber: BPS, 2024. */
  provinces: [
    { name: 'Jawa Barat', island: 'Jawa', pop: 50.3 },
    { name: 'Jawa Timur', island: 'Jawa', pop: 41.8 },
    { name: 'Jawa Tengah', island: 'Jawa', pop: 37.9 },
    { name: 'Sumatera Utara', island: 'Sumatera', pop: 15.9 },
    { name: 'Banten', island: 'Jawa', pop: 12.4 },
    { name: 'DKI Jakarta', island: 'Jawa', pop: 10.7 },
    { name: 'Sulawesi Selatan', island: 'Sulawesi', pop: 9.5 },
    { name: 'Lampung', island: 'Sumatera', pop: 9.2 },
    { name: 'Sumatera Selatan', island: 'Sumatera', pop: 8.9 },
    { name: 'Riau', island: 'Sumatera', pop: 6.9 },
    { name: 'Sumatera Barat', island: 'Sumatera', pop: 5.9 },
    { name: 'Aceh', island: 'Sumatera', pop: 5.6 },
    { name: 'Nusa Tenggara Barat', island: 'Bali dan Nusa Tenggara', pop: 5.6 },
    { name: 'Nusa Tenggara Timur', island: 'Bali dan Nusa Tenggara', pop: 5.6 },
    { name: 'Kalimantan Barat', island: 'Kalimantan', pop: 5.8 },
    { name: 'Bali', island: 'Bali dan Nusa Tenggara', pop: 4.4 },
    { name: 'Kalimantan Selatan', island: 'Kalimantan', pop: 4.3 },
    { name: 'Kalimantan Timur', island: 'Kalimantan', pop: 3.9 },
    { name: 'Jambi', island: 'Sumatera', pop: 3.7 },
    { name: 'DI Yogyakarta', island: 'Jawa', pop: 3.8 },
    { name: 'Sulawesi Tengah', island: 'Sulawesi', pop: 3.1 },
    { name: 'Kalimantan Tengah', island: 'Kalimantan', pop: 2.8 },
    { name: 'Sulawesi Tenggara', island: 'Sulawesi', pop: 2.8 },
    { name: 'Sulawesi Utara', island: 'Sulawesi', pop: 2.7 },
    { name: 'Kepulauan Riau', island: 'Sumatera', pop: 2.2 },
    { name: 'Bengkulu', island: 'Sumatera', pop: 2.1 },
    { name: 'Maluku', island: 'Maluku dan Papua', pop: 2.0 },
    { name: 'Sulawesi Barat', island: 'Sulawesi', pop: 1.5 },
    { name: 'Papua Pegunungan', island: 'Maluku dan Papua', pop: 1.5 },
    { name: 'Bangka Belitung', island: 'Sumatera', pop: 1.5 },
    { name: 'Maluku Utara', island: 'Maluku dan Papua', pop: 1.4 },
    { name: 'Papua Tengah', island: 'Maluku dan Papua', pop: 1.4 },
    { name: 'Gorontalo', island: 'Sulawesi', pop: 1.2 },
    { name: 'Papua', island: 'Maluku dan Papua', pop: 1.1 },
    { name: 'Kalimantan Utara', island: 'Kalimantan', pop: 0.7 },
    { name: 'Papua Barat', island: 'Maluku dan Papua', pop: 0.6 },
    { name: 'Papua Barat Daya', island: 'Maluku dan Papua', pop: 0.6 },
    { name: 'Papua Selatan', island: 'Maluku dan Papua', pop: 0.6 }
  ],

  facts: [
    { label: 'Luas daratan', value: '1,90 jt km²', source: 'BPS, 2024' },
    { label: 'Jumlah pulau', value: '17.380', source: 'BPS, 2024' },
    { label: 'Jumlah provinsi', value: '38', source: 'Kemendagri, 2024' },
    { label: 'Jumlah kabupaten/kota', value: '514', source: 'Kemendagri, 2024' },
    { label: 'Kepadatan penduduk', value: '148 jiwa/km²', source: 'BPS, 2024' },
    { label: 'Usia median', value: '30,7 th', source: 'BPS, 2024' },
    { label: 'Rasio jenis kelamin', value: '101,4', source: 'BPS, 2024' },
    { label: 'Bahasa daerah', value: '718', source: 'Kemendikbud, 2024' }
  ]
};
