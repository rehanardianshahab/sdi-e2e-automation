import { SdiAutomationPayload } from '../schemas/sdi-e2e.schema.js';

export type ProviderAgencyKey = 'KEMENDAGRI' | 'BRIN';

export interface AgencyDatasetTemplate {
  provider: ProviderAgencyKey;
  idDataset: string;
  idData: string;
  idAplikasi: string;
  nama: string;
  deskripsi: string;
  tema: string;
  jenisData: string;
  frekuensi: string;
  klasifikasiRisiko: 'Terbuka' | 'Terbatas' | 'Tertutup';
  namaEntitas: string;
  definisiEntitas: string;
  produsenData: string;
  waliData: string;
  kontak: string;
  dasarKewenangan: string;
  elemen: Array<{
    idElemen: string;
    namaElemen: string;
    alias: string;
    definisi: string;
    tipeData: string;
    formatPanjang: string;
    satuan: string;
    sifatKewajiban: 'Mandatory' | 'Optional';
    isPrimaryKey?: boolean;
  }>;
}

export const KEMENDAGRI_DATASETS: AgencyDatasetTemplate[] = [
  {
    provider: 'KEMENDAGRI',
    idDataset: 'DS-DAGRI-001',
    idData: 'DT-DAGRI-001',
    idAplikasi: 'APP-SIAK-001',
    nama: 'Data Agregat Kependudukan per Wilayah Administrasi',
    deskripsi:
      'Data agregat jumlah penduduk dan kepala keluarga bersih hasil konsolidasi SIAK Terpusat per provinsi dan kabupaten/kota.',
    tema: 'Pemerintahan Umum, Perlindungan Sosial dan Kesehatan',
    jenisData: 'Data Induk',
    frekuensi: 'Semesteran',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'agregat_kependudukan_wilayah',
    definisiEntitas:
      'Entitas ringkasan jumlah penduduk, jenis kelamin, dan kepala keluarga menurut kode wilayah administrasi Kemendagri.',
    produsenData: 'Direktorat Jenderal Kependudukan dan Pencatatan Sipil',
    waliData: 'Pusat Data dan Informasi Kemendagri (Pusdatin Kemendagri)',
    kontak: 'pusdatin@kemendagri.go.id',
    dasarKewenangan:
      'Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia dan Undang-Undang Nomor 24 Tahun 2013 tentang Administrasi Kependudukan.',
    elemen: [
      {
        idElemen: 'DE-DAGRI-001',
        namaElemen: 'kode_wilayah_administrasi',
        alias: 'kode_wilayah',
        definisi: 'Kode unik wilayah administrasi pemerintahan sesuai Kepmendagri.',
        tipeData: 'String',
        formatPanjang: '15',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-DAGRI-002',
        namaElemen: 'jumlah_penduduk_total',
        alias: 'jml_penduduk',
        definisi: 'Total jumlah penduduk tercatat pada wilayah administrasi terkait.',
        tipeData: 'Integer',
        formatPanjang: '12',
        satuan: 'Jiwa',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-003',
        namaElemen: 'jumlah_kepala_keluarga',
        alias: 'jml_kk',
        definisi: 'Total jumlah kartu keluarga aktif yang terdaftar pada wilayah administrasi.',
        tipeData: 'Integer',
        formatPanjang: '11',
        satuan: 'KK',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-004',
        namaElemen: 'periode_semester',
        alias: 'semester',
        definisi: 'Periode rilis data kependudukan bersih (Semester I atau II).',
        tipeData: 'String',
        formatPanjang: '10',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-005',
        namaElemen: 'status_konsolidasi',
        alias: 'status_data',
        definisi: 'Status validasi dan pembersihan data agregat oleh Ditjen Dukcapil.',
        tipeData: 'String',
        formatPanjang: '30',
        satuan: '-',
        sifatKewajiban: 'Optional'
      }
    ]
  },
  {
    provider: 'KEMENDAGRI',
    idDataset: 'DS-DAGRI-002',
    idData: 'DT-DAGRI-002',
    idAplikasi: 'APP-WILAYAH-001',
    nama: 'Master Kode dan Data Wilayah Administrasi Pemerintahan',
    deskripsi:
      'Referensi nasional kode dan nama provinsi, kabupaten/kota, kecamatan, serta desa/kelurahan sesuai keputusan Menteri Dalam Negeri.',
    tema: 'Pemerintahan Umum, Pembangunan Daerah',
    jenisData: 'Kode Referensi',
    frekuensi: 'Tahunan',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'master_wilayah_administrasi',
    definisiEntitas:
      'Entitas induk kode wilayah administrasi pemerintahan dari tingkat provinsi hingga desa/kelurahan.',
    produsenData: 'Direktorat Jenderal Bina Administrasi Kewilayahan',
    waliData: 'Pusat Data dan Informasi Kemendagri (Pusdatin Kemendagri)',
    kontak: 'pusdatin@kemendagri.go.id',
    dasarKewenangan:
      'Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia dan Permendagri tentang Kode dan Data Wilayah Administrasi Pemerintahan.',
    elemen: [
      {
        idElemen: 'DE-DAGRI-011',
        namaElemen: 'kode_wilayah_kemendagri',
        alias: 'kode_kemendagri',
        definisi: 'Kode baku wilayah administrasi pemerintahan nasional.',
        tipeData: 'String',
        formatPanjang: '15',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-DAGRI-012',
        namaElemen: 'nama_wilayah_administrasi',
        alias: 'nama_wilayah',
        definisi: 'Nama resmi satuan wilayah pemerintahan daerah atau desa/kelurahan.',
        tipeData: 'String',
        formatPanjang: '150',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-013',
        namaElemen: 'tingkat_wilayah',
        alias: 'level_wilayah',
        definisi: 'Hierarki wilayah (Provinsi, Kabupaten, Kota, Kecamatan, Desa, Kelurahan).',
        tipeData: 'String',
        formatPanjang: '25',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-014',
        namaElemen: 'luas_wilayah',
        alias: 'luas_km2',
        definisi: 'Luas wilayah administratif dalam satuan kilometer persegi.',
        tipeData: 'Float',
        formatPanjang: '12',
        satuan: 'km2',
        sifatKewajiban: 'Optional'
      },
      {
        idElemen: 'DE-DAGRI-015',
        namaElemen: 'tahun_penetapan',
        alias: 'tahun_kepmendagri',
        definisi: 'Tahun penetapan Keputusan Menteri Dalam Negeri untuk pemutakhiran kode wilayah.',
        tipeData: 'Integer',
        formatPanjang: '4',
        satuan: 'Tahun',
        sifatKewajiban: 'Mandatory'
      }
    ]
  },
  {
    provider: 'KEMENDAGRI',
    idDataset: 'DS-DAGRI-003',
    idData: 'DT-DAGRI-003',
    idAplikasi: 'APP-IID-001',
    nama: 'Indeks Inovasi Daerah (IID) Pemerintah Provinsi dan Kab/Kota',
    deskripsi:
      'Hasil pengukuran dan penilaian indeks inovasi tata kelola pemerintahan daerah serta pelayanan publik di seluruh pemda.',
    tema: 'Pemerintahan Umum, Pembangunan Daerah',
    jenisData: 'Data Induk',
    frekuensi: 'Tahunan',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'indeks_inovasi_daerah',
    definisiEntitas:
      'Entitas skor indeks, predikat, dan jumlah inisiatif inovasi daerah per pemerintah daerah.',
    produsenData: 'Badan Strategi Kebijakan Dalam Negeri (BSKDN)',
    waliData: 'Pusat Data dan Informasi Kemendagri (Pusdatin Kemendagri)',
    kontak: 'bskdn@kemendagri.go.id',
    dasarKewenangan:
      'Peraturan Pemerintah Nomor 38 Tahun 2017 tentang Inovasi Daerah dan Perpres Nomor 39 Tahun 2019 tentang Satu Data Indonesia.',
    elemen: [
      {
        idElemen: 'DE-DAGRI-021',
        namaElemen: 'id_penilaian_iid',
        alias: 'id_iid',
        definisi: 'Identifier unik record pengukuran Indeks Inovasi Daerah.',
        tipeData: 'String',
        formatPanjang: '50',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-DAGRI-022',
        namaElemen: 'kode_pemerintah_daerah',
        alias: 'kode_pemda',
        definisi: 'Kode wilayah pemerintah provinsi atau kabupaten/kota peserta pengukuran IID.',
        tipeData: 'String',
        formatPanjang: '10',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-023',
        namaElemen: 'skor_indeks_inovasi',
        alias: 'skor_iid',
        definisi: 'Nilai komposit indeks inovasi daerah skala 0 sampai 100.',
        tipeData: 'Float',
        formatPanjang: '6',
        satuan: 'Poin',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-024',
        namaElemen: 'predikat_inovasi',
        alias: 'predikat',
        definisi: 'Kategori predikat (Sangat Inovatif, Inovatif, Kurang Inovatif).',
        tipeData: 'String',
        formatPanjang: '40',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-025',
        namaElemen: 'tahun_pengukuran',
        alias: 'tahun',
        definisi: 'Tahun pelaksanaan pengukuran Indeks Inovasi Daerah.',
        tipeData: 'Integer',
        formatPanjang: '4',
        satuan: 'Tahun',
        sifatKewajiban: 'Optional'
      }
    ]
  },
  {
    provider: 'KEMENDAGRI',
    idDataset: 'DS-DAGRI-004',
    idData: 'DT-DAGRI-004',
    idAplikasi: 'APP-SIPD-001',
    nama: 'Realisasi Anggaran Pendapatan dan Belanja Daerah (APBD)',
    deskripsi:
      'Data ringkasan pagu dan realisasi pendapatan serta belanja daerah yang dihimpun melalui Sistem Informasi Pemerintahan Daerah (SIPD).',
    tema: 'Ekonomi dan Industri, Pembangunan Daerah',
    jenisData: 'Data Transaksi',
    frekuensi: 'Triwulanan',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'realisasi_apbd_daerah',
    definisiEntitas:
      'Entitas ringkasan pagu anggaran dan realisasi belanja riset/pembangunan pada APBD provinsi dan kabupaten/kota.',
    produsenData: 'Direktorat Jenderal Bina Keuangan Daerah',
    waliData: 'Pusat Data dan Informasi Kemendagri (Pusdatin Kemendagri)',
    kontak: 'sipd@kemendagri.go.id',
    dasarKewenangan:
      'Peraturan Pemerintah Nomor 12 Tahun 2019 tentang Pengelolaan Keuangan Daerah dan Perpres Nomor 39 Tahun 2019 tentang Satu Data Indonesia.',
    elemen: [
      {
        idElemen: 'DE-DAGRI-031',
        namaElemen: 'id_realisasi_apbd',
        alias: 'id_realisasi',
        definisi: 'Identifier unik pencatatan realisasi APBD per pemerintah daerah dan periode.',
        tipeData: 'String',
        formatPanjang: '50',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-DAGRI-032',
        namaElemen: 'kode_pemerintah_daerah',
        alias: 'kode_pemda',
        definisi: 'Kode wilayah pemerintah daerah pemilik anggaran.',
        tipeData: 'String',
        formatPanjang: '10',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-033',
        namaElemen: 'pagu_anggaran_belanja',
        alias: 'pagu_belanja',
        definisi: 'Total pagu anggaran belanja daerah dalam satuan rupiah.',
        tipeData: 'Float',
        formatPanjang: '18',
        satuan: 'Rupiah',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-034',
        namaElemen: 'nilai_realisasi_belanja',
        alias: 'realisasi_belanja',
        definisi: 'Total realisasi serapan anggaran belanja daerah.',
        tipeData: 'Float',
        formatPanjang: '18',
        satuan: 'Rupiah',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-DAGRI-035',
        namaElemen: 'tahun_anggaran',
        alias: 'tahun_apbd',
        definisi: 'Tahun anggaran berjalan sesuai dokumen DPA daerah.',
        tipeData: 'Integer',
        formatPanjang: '4',
        satuan: 'Tahun',
        sifatKewajiban: 'Optional'
      }
    ]
  }
];

export const BRIN_DATASETS: AgencyDatasetTemplate[] = [
  {
    provider: 'BRIN',
    idDataset: 'DS-BRIN-001',
    idData: 'DT-BRIN-001',
    idAplikasi: 'APP-IDSD-001',
    nama: 'Indeks Daya Saing Daerah (IDSD) Nasional',
    deskripsi:
      'Data skor pengukuran Indeks Daya Saing Daerah berbasis 12 pilar inovasi, SDM, dan ekosistem riset seluruh provinsi dan kabupaten/kota.',
    tema: 'Ekonomi dan Industri, Pendidikan dan Tenaga Kerja',
    jenisData: 'Data Induk',
    frekuensi: 'Tahunan',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'indeks_daya_saing_daerah',
    definisiEntitas:
      'Entitas skor pilar daya saing dan nilai komposit IDSD per wilayah administrasi provinsi dan kabupaten/kota.',
    produsenData: 'Deputi Bidang Kebijakan Riset dan Inovasi BRIN',
    waliData: 'Pusat Data dan Informasi BRIN (Pusdatin BRIN)',
    kontak: 'pusdatin@brin.go.id',
    dasarKewenangan:
      'Peraturan Presiden Nomor 78 Tahun 2021 tentang BRIN dan Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia.',
    elemen: [
      {
        idElemen: 'DE-BRIN-001',
        namaElemen: 'id_evaluasi_idsd',
        alias: 'id_idsd',
        definisi: 'Identifier unik hasil pengukuran Indeks Daya Saing Daerah.',
        tipeData: 'String',
        formatPanjang: '50',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-BRIN-002',
        namaElemen: 'kode_wilayah_daerah',
        alias: 'kode_wilayah',
        definisi: 'Kode wilayah provinsi/kabupaten/kota mengacu kode Kemendagri.',
        tipeData: 'String',
        formatPanjang: '15',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-003',
        namaElemen: 'skor_pilar_kapabilitas_inovasi',
        alias: 'skor_inovasi',
        definisi: 'Skor pilar kapabilitas inovasi daerah skala 0 sampai 5.',
        tipeData: 'Float',
        formatPanjang: '5',
        satuan: 'Poin',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-004',
        namaElemen: 'skor_idsd_komposit',
        alias: 'skor_komposit',
        definisi: 'Nilai komposit akhir Indeks Daya Saing Daerah.',
        tipeData: 'Float',
        formatPanjang: '5',
        satuan: 'Poin',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-005',
        namaElemen: 'tahun_evaluasi',
        alias: 'tahun',
        definisi: 'Tahun penerbitan hasil pengukuran IDSD oleh BRIN.',
        tipeData: 'Integer',
        formatPanjang: '4',
        satuan: 'Tahun',
        sifatKewajiban: 'Optional'
      }
    ]
  },
  {
    provider: 'BRIN',
    idDataset: 'DS-BRIN-002',
    idData: 'DT-BRIN-002',
    idAplikasi: 'APP-KI-001',
    nama: 'Data Kekayaan Intelektual dan Paten Hasil Riset Nasional',
    deskripsi:
      'Katalog invensi, paten terdaftar, hak cipta, dan desain industri hasil kegiatan penelitian dan inovasi di lingkungan BRIN dan mitra daerah.',
    tema: 'Ekonomi dan Industri, Pendidikan dan Tenaga Kerja',
    jenisData: 'Data Induk',
    frekuensi: 'Triwulanan',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'kekayaan_intelektual_riset',
    definisiEntitas:
      'Entitas pencatatan pendaftaran paten dan kekayaan intelektual hasil riset nasional.',
    produsenData: 'Direktorat Manajemen Kekayaan Intelektual BRIN',
    waliData: 'Pusat Data dan Informasi BRIN (Pusdatin BRIN)',
    kontak: 'pusdatin@brin.go.id',
    dasarKewenangan:
      'Undang-Undang Nomor 11 Tahun 2019 tentang Sistem Nasional Ilmu Pengetahuan dan Teknologi serta Perpres Nomor 39 Tahun 2019.',
    elemen: [
      {
        idElemen: 'DE-BRIN-011',
        namaElemen: 'nomor_permohonan_ki',
        alias: 'no_permohonan',
        definisi: 'Nomor registrasi permohonan paten atau kekayaan intelektual resmi.',
        tipeData: 'String',
        formatPanjang: '50',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-BRIN-012',
        namaElemen: 'judul_invensi_riset',
        alias: 'judul_invensi',
        definisi: 'Judul resmi invensi atau karya riset yang didaftarkan.',
        tipeData: 'String',
        formatPanjang: '200',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-013',
        namaElemen: 'jenis_kekayaan_intelektual',
        alias: 'jenis_ki',
        definisi: 'Jenis perlindungan (Paten, Paten Sederhana, Hak Cipta, PVT, Desain Industri).',
        tipeData: 'String',
        formatPanjang: '40',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-014',
        namaElemen: 'status_perlindungan',
        alias: 'status_ki',
        definisi: 'Status pemrosesan (Terdaftar, Granted, Dalam Pemeriksaan Substantif).',
        tipeData: 'String',
        formatPanjang: '40',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-015',
        namaElemen: 'tahun_pendaftaran',
        alias: 'tahun_daftar',
        definisi: 'Tahun pengajuan pendaftaran kekayaan intelektual.',
        tipeData: 'Integer',
        formatPanjang: '4',
        satuan: 'Tahun',
        sifatKewajiban: 'Optional'
      }
    ]
  },
  {
    provider: 'BRIN',
    idDataset: 'DS-BRIN-003',
    idData: 'DT-BRIN-003',
    idAplikasi: 'APP-ELSA-001',
    nama: 'Data Infrastruktur Laboratorium dan Layanan Sains Terbuka (ELSA)',
    deskripsi:
      'Inventarisasi fasilitas laboratorium, peralatan pengujian sains, serta ketersediaan layanan riset terbuka BRIN di berbagai wilayah.',
    tema: 'Ekonomi dan Industri, Pendidikan dan Tenaga Kerja',
    jenisData: 'Data Induk',
    frekuensi: 'Semesteran',
    klasifikasiRisiko: 'Terbatas',
    namaEntitas: 'infrastruktur_lab_elsa',
    definisiEntitas:
      'Entitas daftar laboratorium, lokasi sebaran wilayah, dan status layanan pengujian ilmiah.',
    produsenData: 'Deputi Bidang Infrastruktur Riset dan Inovasi BRIN',
    waliData: 'Pusat Data dan Informasi BRIN (Pusdatin BRIN)',
    kontak: 'elsa@brin.go.id',
    dasarKewenangan:
      'Peraturan Presiden Nomor 78 Tahun 2021 tentang BRIN dan Perpres Nomor 39 Tahun 2019 tentang Satu Data Indonesia.',
    elemen: [
      {
        idElemen: 'DE-BRIN-021',
        namaElemen: 'kode_fasilitas_lab',
        alias: 'kode_lab',
        definisi: 'Kode identitas unik fasilitas laboratorium riset BRIN.',
        tipeData: 'String',
        formatPanjang: '30',
        satuan: '-',
        sifatKewajiban: 'Mandatory',
        isPrimaryKey: true
      },
      {
        idElemen: 'DE-BRIN-022',
        namaElemen: 'nama_laboratorium',
        alias: 'nama_lab',
        definisi: 'Nama resmi unit laboratorium pengujian atau kawasan sains.',
        tipeData: 'String',
        formatPanjang: '150',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-023',
        namaElemen: 'kode_provinsi_lokasi',
        alias: 'kode_provinsi',
        definisi: 'Kode provinsi lokasi fisik fasilitas laboratorium.',
        tipeData: 'String',
        formatPanjang: '10',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      },
      {
        idElemen: 'DE-BRIN-024',
        namaElemen: 'kapasitas_layanan_bulanan',
        alias: 'kapasitas_uji',
        definisi: 'Estimasi kapasitas sampel pengujian per bulan.',
        tipeData: 'Integer',
        formatPanjang: '10',
        satuan: 'Sampel/Bulan',
        sifatKewajiban: 'Optional'
      },
      {
        idElemen: 'DE-BRIN-025',
        namaElemen: 'status_operasional',
        alias: 'status_lab',
        definisi: 'Status kesiapan operasional fasilitas laboratorium (Aktif/Pemeliharaan).',
        tipeData: 'String',
        formatPanjang: '30',
        satuan: '-',
        sifatKewajiban: 'Mandatory'
      }
    ]
  }
];

let rotationCounter = 0;

export function buildBrinKemendagriPayload(
  provider: ProviderAgencyKey,
  templateIndex?: number
): SdiAutomationPayload {
  const pool = provider === 'KEMENDAGRI' ? KEMENDAGRI_DATASETS : BRIN_DATASETS;
  const idx =
    templateIndex !== undefined
      ? Math.abs(templateIndex) % pool.length
      : rotationCounter++ % pool.length;
  const tpl = pool[idx];

  const isProviderKemendagri = provider === 'KEMENDAGRI';
  const targetInstansiName = isProviderKemendagri
    ? 'KEMENTERIAN DALAM NEGERI'
    : 'BADAN RISET DAN INOVASI NASIONAL';
  const requesterName = isProviderKemendagri
    ? 'Badan Riset dan Inovasi Nasional (BRIN)'
    : 'Kementerian Dalam Negeri (Kemendagri)';
  const slug = tpl.namaEntitas.toLowerCase().replace(/[^a-z0-9_-]+/g, '-');
  const domain = isProviderKemendagri ? 'kemendagri.go.id' : 'brin.go.id';

  return {
    kebutuhanData: {
      namaData: tpl.nama,
      instansiIndikasi: targetInstansiName,
      produsenData: tpl.produsenData,
      waliData: tpl.waliData,
      tujuanPengusulan: `Sinkronisasi dan pemanfaatan ${tpl.nama} dari ${targetInstansiName} untuk mendukung kajian kebijakan dan integrasi layanan di ${requesterName}.`.slice(
        0,
        255
      ),
      catatanReviewSekretariat: `Usulan kebutuhan ${tpl.nama} telah diverifikasi sesuai standar Satu Data Indonesia dan ditetapkan dapat disediakan oleh ${targetInstansiName}.`.slice(
        0,
        255
      )
    },
    registrasiDataset: {
      step1Informasi: {
        idDataset: tpl.idDataset,
        idAplikasi: tpl.idAplikasi,
        nama: tpl.nama,
        deskripsi: tpl.deskripsi.slice(0, 255),
        tema: tpl.tema,
        jenisData: tpl.jenisData,
        klasifikasiRisiko: tpl.klasifikasiRisiko,
        frekuensi: tpl.frekuensi,
        formatData: ['JSON'],
        dampakKerahasiaan: 'sedang',
        dampakIntegritas: 'tinggi',
        dampakKetersediaan: 'sedang',
        lisensi: 'Lisensi Berbagi Pakai Antarinstansi Pemerintah (SDI)',
        versi: '1.0',
        standar: 'Standar Data Statistik & Administrasi Nasional (SDI)',
        kodeReferensi: 'Kode Wilayah Administrasi Pemerintahan (Kemendagri)',
        tujuanPemanfaatan: `Mendukung interoperabilitas ${tpl.nama} antarinstansi pemerintah melalui SKDN & SPLP.`,
        kontak: tpl.kontak
      },
      step2Entitas: [
        {
          idData: tpl.idData,
          idDataset: tpl.idDataset,
          namaEntitas: tpl.namaEntitas,
          definisi: tpl.definisiEntitas.slice(0, 255)
        }
      ],
      step3KamusData: tpl.elemen.map((el) => ({
        idElemen: el.idElemen,
        idData: tpl.idData,
        namaElemen: el.namaElemen,
        namaEntitas: tpl.namaEntitas,
        alias: el.alias,
        definisi: el.definisi.slice(0, 255),
        tipeData: el.tipeData,
        formatPanjang: el.formatPanjang,
        satuan: el.satuan,
        sifatKewajiban: el.sifatKewajiban,
        isPrimaryKey: Boolean(el.isPrimaryKey),
        idStandar: 'Standar Data Nasional SDI',
        aturanValidasi: `${el.sifatKewajiban} - ${el.tipeData}(${el.formatPanjang})`
      }))
    },
    registrasiLayananLID: {
      apiTitle: `REST API ${tpl.nama}`.slice(0, 100),
      apiName: `api-${slug}-v1`,
      apiDesc: `Layanan REST API interoperabilitas SKDN untuk pertukaran ${tpl.nama} (${targetInstansiName}).`.slice(
        0,
        255
      ),
      exchangeMethod: 'REST API',
      format: 'JSON',
      keamanan: 'OAuth 2.0 (Bearer Token)',
      endpointUrl: `https://api.${domain}/v1/${slug}`,
      documentationUrl: `https://docs.${domain}/openapi/${slug}.json`,
      version: '1.0.0',
      slaAvailability: '99.9%'
    },
    pengajuanAksesLID: {
      classificationType: 'terbatas',
      peranIndex: 1,
      peranLabel: 'Produsen Data (Mendukung produksi data resmi instansi)',
      namaSistem: 'Sistem Informasi Pemerintahan Daerah (SIPD)',
      layananDiminta: 'REST API (HTTP/JSON)',
      levelData: 'dataset',
      tujuanPenggunaan: `Integrasi dan sinkronisasi ${tpl.nama} dari ${targetInstansiName} untuk analisis kebijakan dan layanan digital ${requesterName}.`,
      dasarKewenangan: tpl.dasarKewenangan,
      granularitas: 'Makro',
      periodeAwal: '2026-12-10',
      periodeAkhir: '2026-12-25',
      frekuensiAkses: '1000 request/hari',
      metodePertukaran: 'Web Service / REST API (SPLP)',
      komitmenKeamanan:
        'Koneksi Terenkripsi TLS 1.3 via Gateway SPLP, autentikasi OAuth 2.0 Client Credentials, IP Whitelist, dan pencatatan log audit.'
    }
  };
}

