// Auto-generated directly from Kemenpora MTN CSV files:
// B2. RegDataset .csv, B3. RegEntitasData.csv, B4. RegKamusData.csv
import { RegistrasiDatasetPayload } from '../schemas/sdi-e2e.schema.js';

export interface KemenporaEntity {
  idData?: string;
  idDataset?: string;
  namaEntitas: string;
  definisi: string;
}

export interface KemenporaKamusElement {
  idElemen?: string;
  idData?: string;
  namaEntitas: string;
  namaElemen: string;
  alias: string;
  definisi: string;
  satuan: string;
  tipeData: string;
  formatPanjang: string;
  sifatKewajiban: 'Mandatory' | 'Optional';
  isPrimaryKey?: boolean;
  idStandar?: string;
  aturanValidasi?: string;
}

/**
 * Data JSON lengkap 30 Dataset MTN Kemenpora yang diekstrak langsung dari CSV B2, B3, dan B4.
 * Setiap dataset terhubung secara relasional dengan entitas terkait dan kamus datanya.
 */
export const kemenporaMtnDatasetsJson: Record<string, RegistrasiDatasetPayload> = {
  "DS-PORA-001": {
    "step1Informasi": {
      "nama": "olahragawan",
      "deskripsi": "Tabel untuk menyimpan data olahragawan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data olahragawan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "olahragawan",
        "definisi": "Tabel untuk menyimpan data olahragawan"
      },
      {
        "namaEntitas": "pelatnas_atlet",
        "definisi": "Tabel untuk menyimpan data atlet Pemusatan Latihan Nasional"
      },
      {
        "namaEntitas": "atlet_cabor",
        "definisi": "Tabel untuk menyimpan data atlet cabang olahraga"
      },
      {
        "namaEntitas": "atlet_disabilitas",
        "definisi": "Master Data atlet disabilitas"
      },
      {
        "namaEntitas": "detil_pembinaan",
        "definisi": "Tabel untuk menyimpan data histori pembinaan olahragawan"
      },
      {
        "namaEntitas": "atlet_pelatih",
        "definisi": "Tabel untuk menyimpan data relasi pembinaan antara atlet dan pelatih"
      },
      {
        "namaEntitas": "atlet_pendidikan",
        "definisi": "Tabel untuk menyimpan data riwayat pendidikan atlet"
      },
      {
        "namaEntitas": "histori_prestasi",
        "definisi": "Tabel untuk menyimpan data histori prestasi olahragawan"
      },
      {
        "namaEntitas": "pengukuran_skill",
        "definisi": "Tabel untuk menyimpan data pengukuran skill"
      },
      {
        "namaEntitas": "pengukuran_biomotorik",
        "definisi": "Tabel untuk menyimpan data pengukuran biomotorik"
      },
      {
        "namaEntitas": "pengukuran_antro",
        "definisi": "Tabel untuk menyimpan data pengukuran antropometri"
      },
      {
        "namaEntitas": "pengukuran_kebugaran",
        "definisi": "Tabel untuk menyimpan data pengukuran kebugaran"
      },
      {
        "namaEntitas": "pengukuran_psikologi",
        "definisi": "Tabel untuk menyimpan data pengukuran psikologi"
      },
      {
        "namaEntitas": "pengukuran_kesehatan",
        "definisi": "Tabel untuk menyimpan data pengukuran kesehatan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "olahragawan",
        "alias": "id_olahragawan",
        "definisi": "ID unik data talenta",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nik",
        "namaEntitas": "olahragawan",
        "alias": "nik",
        "definisi": "Nomor Induk Kependudukan",
        "tipeData": "varchar",
        "formatPanjang": "21",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nisn",
        "namaEntitas": "olahragawan",
        "alias": "nisn",
        "definisi": "Nomor Induk SIswa Nasional",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_asal",
        "namaEntitas": "olahragawan",
        "alias": "id_asal",
        "definisi": "Asal Daerah Olahragawan",
        "tipeData": "int",
        "formatPanjang": "20",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_lengkap",
        "namaEntitas": "olahragawan",
        "alias": "nama_lengkap",
        "definisi": "Nama lengkap Olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_depan",
        "namaEntitas": "olahragawan",
        "alias": "nama_depan",
        "definisi": "Nama Depan Olahrgawan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_belakang",
        "namaEntitas": "olahragawan",
        "alias": "nama_belakang",
        "definisi": "Nama belakang Olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "jenis_kelamin",
        "namaEntitas": "olahragawan",
        "alias": "jenis_kelamin",
        "definisi": "Jenis kelamin olahrgaawan",
        "tipeData": "varchar",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "provinsi",
        "namaEntitas": "olahragawan",
        "alias": "provinsi",
        "definisi": "Asal Daerah Olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "alamat",
        "namaEntitas": "olahragawan",
        "alias": "alamat",
        "definisi": "alamat berdasarkan KTP",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "alamat_domisili",
        "namaEntitas": "olahragawan",
        "alias": "alamat_domisili",
        "definisi": "alamat domisili olahragawan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tempat_lahir",
        "namaEntitas": "olahragawan",
        "alias": "tempat_lahir",
        "definisi": "tempat lahir olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_lahir",
        "namaEntitas": "olahragawan",
        "alias": "tanggal_lahir",
        "definisi": "tanggal lahir olahrgawan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status_disabilitas",
        "namaEntitas": "olahragawan",
        "alias": "status_disabilitas",
        "definisi": "status apakah olahragawan tersebut penyandang disabilitas",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "foto",
        "namaEntitas": "olahragawan",
        "alias": "foto",
        "definisi": "url foto",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "olahragawan",
        "alias": "status",
        "definisi": "status keaktifan olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_atlet_cabor",
        "namaEntitas": "atlet_cabor",
        "alias": "id_atlet_cabor",
        "definisi": "ID unik atlet cabang olahraga",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "atlet_cabor",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_cabor",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor",
        "namaEntitas": "atlet_cabor",
        "alias": "nomor",
        "definisi": "Nomor cabang olahraga",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id",
        "namaEntitas": "atlet_pelatih",
        "alias": "id",
        "definisi": "ID unik relasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "atlet_pelatih",
        "alias": "id_tenor",
        "definisi": "ID unik tenaga olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_pelatih",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "peran",
        "namaEntitas": "atlet_pelatih",
        "alias": "peran",
        "definisi": "Peran pelatih",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_mulai",
        "namaEntitas": "atlet_pelatih",
        "alias": "tanggal_mulai",
        "definisi": "Tanggal mulai kontrak",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_selesai",
        "namaEntitas": "atlet_pelatih",
        "alias": "tanggal_selesai",
        "definisi": "Tanggal selesai kontrak",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_atlet_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "id_atlet_pendidikan",
        "definisi": "ID unik pendidikan atlet",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "id_pendidikan",
        "definisi": "ID unik pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenjang_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "jenjang_pendidikan",
        "definisi": "Jenjang pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "nama_pendidikan",
        "definisi": "Nama pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "prodi",
        "namaEntitas": "atlet_pendidikan",
        "alias": "prodi",
        "definisi": "Nama program studi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "provinsi",
        "namaEntitas": "atlet_pendidikan",
        "alias": "provinsi",
        "definisi": "Nama provinsi",
        "tipeData": "varchar",
        "formatPanjang": "200",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "negara",
        "namaEntitas": "atlet_pendidikan",
        "alias": "negara",
        "definisi": "Nama negara",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pembinaan",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_pembinaan",
        "definisi": "ID unik pendataan pembinaan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tgl_mulai",
        "namaEntitas": "detil_pembinaan",
        "alias": "tgl_mulai",
        "definisi": "Periode mulai pembinaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tgl_selesai",
        "namaEntitas": "detil_pembinaan",
        "alias": "tgl_selesai",
        "definisi": "Periode Akhir pembinaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "detil_pembinaan",
        "alias": "status",
        "definisi": "Status pembinaan olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_histori_prestasi",
        "namaEntitas": "histori_prestasi",
        "alias": "id_histori_prestasi",
        "definisi": "ID unik histori prestasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "histori_prestasi",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_event",
        "namaEntitas": "histori_prestasi",
        "alias": "jenis_event",
        "definisi": "Nama Event",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "level_event",
        "namaEntitas": "histori_prestasi",
        "alias": "level_event",
        "definisi": "Level Event",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "kategori_event",
        "namaEntitas": "histori_prestasi",
        "alias": "kategori_event",
        "definisi": "Kategori Event",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_event",
        "namaEntitas": "histori_prestasi",
        "alias": "nama_event",
        "definisi": "Nama Event",
        "tipeData": "Varchar",
        "formatPanjang": "200",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "prestasi",
        "namaEntitas": "histori_prestasi",
        "alias": "prestasi",
        "definisi": "Nama Prestasi",
        "tipeData": "Varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor",
        "namaEntitas": "histori_prestasi",
        "alias": "nomor",
        "definisi": "Nomor cabang olahraga",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "peringkat",
        "namaEntitas": "histori_prestasi",
        "alias": "peringkat",
        "definisi": "peringkat",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "capaian_perolehan_score",
        "namaEntitas": "histori_prestasi",
        "alias": "capaian_perolehan_score",
        "definisi": "Skor",
        "tipeData": "Varchar",
        "formatPanjang": "200",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_penyelenggara",
        "namaEntitas": "histori_prestasi",
        "alias": "nama_penyelenggara",
        "definisi": "Nama penyelenggara",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tempat_penyelenggaran",
        "namaEntitas": "histori_prestasi",
        "alias": "tempat_penyelenggaran",
        "definisi": "Lokasi",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "histori_prestasi",
        "alias": "tahun",
        "definisi": "Tahun perolehan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id",
        "namaEntitas": "pelatnas_atlet",
        "alias": "id",
        "definisi": "ID unik atlet Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "10",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "pelatnas_id",
        "namaEntitas": "pelatnas_atlet",
        "alias": "pelatnas_id",
        "definisi": "ID unik Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "10",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pelatnas_atlet",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tahun",
        "definisi": "Tahun",
        "tipeData": "year",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "pelatnas_atlet",
        "alias": "status",
        "definisi": "Status atlet di pelatnas",
        "tipeData": "enum('aktif', 'cadangan', 'alumni')",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_gabung",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tanggal_gabung",
        "definisi": "Tahun gabung",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_keluar",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tanggal_keluar",
        "definisi": "Tahun keluar",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "keterangan",
        "namaEntitas": "pelatnas_atlet",
        "alias": "keterangan",
        "definisi": "Keterangan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "created_at",
        "namaEntitas": "pelatnas_atlet",
        "alias": "created_at",
        "definisi": "Data dibuat",
        "tipeData": "timestamp",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_pengukuran_antro",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_pengukuran_antro",
        "definisi": "ID unik pengukuran antropometri",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_antro",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_param_antro",
        "definisi": "ID uni parameter antropometri",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_antro",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_antro",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_antro",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_antro",
        "alias": "score",
        "definisi": "Skor antropometri",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_biomotorik",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_pengukuran_biomotorik",
        "definisi": "ID unik pengukuran biomotorik",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_biomotorik",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_param_biomotorik",
        "definisi": "ID uni parameter biomotorik",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "score",
        "definisi": "Skor antropometri",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_kebugaran",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_pengukuran_kebugaran",
        "definisi": "ID unik pengukuran kebugaran",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_kebugaran",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_param_kebugaran",
        "definisi": "ID unik parameter kebugaran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "score",
        "definisi": "Skor kebugaran",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_kesehatan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_pengukuran_kesehatan",
        "definisi": "ID unik pengukuran kesehatan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_kesehatan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_param_kesehatan",
        "definisi": "ID unik parameter kesehatan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "score",
        "definisi": "Skor kesehatan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_psikologi",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_pengukuran_psikologi",
        "definisi": "ID unik pengukuran psikologi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_psikologi",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_param_psikologi",
        "definisi": "ID unik parameter psikologi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "score",
        "definisi": "Skor psikologi",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_skill",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_pengukuran_skill",
        "definisi": "ID unik pengukuran skill",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_skill",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_param_skill",
        "definisi": "ID unik parameter skill",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_skill",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_skill",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_skill",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_skill",
        "alias": "score",
        "definisi": "Skor skill",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_klasifikasi",
        "namaEntitas": "atlet_disabilitas",
        "alias": "id_klasifikasi",
        "definisi": "ID unik klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_disabilitas",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-002": {
    "step1Informasi": {
      "nama": "tenor",
      "deskripsi": "Tabel untuk menyimpan data Tenaga Keolahragaan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data tenor Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "tenor",
        "definisi": "Tabel untuk menyimpan data Tenaga Keolahragaan"
      },
      {
        "namaEntitas": "atlet_pelatih",
        "definisi": "Tabel untuk menyimpan data relasi pembinaan antara atlet dan pelatih"
      },
      {
        "namaEntitas": "tenor_pendidikan",
        "definisi": "Tabel untuk menyimpan data Pendidikan Tenaga Keolahragaan"
      },
      {
        "namaEntitas": "riwayat_sertifikasi",
        "definisi": "Tabel untuk menyimpan data riwayat sertifikasi"
      },
      {
        "namaEntitas": "riwayat_penugasan",
        "definisi": "Tabel untuk menyimpan data riwayat penugasan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "tenor",
        "alias": "id_tenor",
        "definisi": "ID unik data tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nik",
        "namaEntitas": "tenor",
        "alias": "nik",
        "definisi": "nomor induk kependudukan",
        "tipeData": "varchar",
        "formatPanjang": "21",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "jenis_tenor",
        "namaEntitas": "tenor",
        "alias": "jenis_tenor",
        "definisi": "Jenis tenaga keolahrgaaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "profesi",
        "namaEntitas": "tenor",
        "alias": "profesi",
        "definisi": "Profesi dari tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_lengkap",
        "namaEntitas": "tenor",
        "alias": "nama_lengkap",
        "definisi": "Nama lengkap Tenaga keoalahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_depan",
        "namaEntitas": "tenor",
        "alias": "nama_depan",
        "definisi": "Nama depan Tenaga keoalahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_belakang",
        "namaEntitas": "tenor",
        "alias": "nama_belakang",
        "definisi": "Nama belakang Tenaga keoalahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "alamat",
        "namaEntitas": "tenor",
        "alias": "alamat",
        "definisi": "alamat berdasarkan KTP",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "alamat_domisili",
        "namaEntitas": "tenor",
        "alias": "alamat_domisili",
        "definisi": "alamat domisili tenaga keolahragaan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tempat_lahir",
        "namaEntitas": "tenor",
        "alias": "tempat_lahir",
        "definisi": "tempat lahir tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_lahir",
        "namaEntitas": "tenor",
        "alias": "tanggal_lahir",
        "definisi": "tanggal lahir tenaga keolahragaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "jenis_kelamin",
        "namaEntitas": "tenor",
        "alias": "jenis_kelamin",
        "definisi": "jenis kelamin tenaga keolahragaan",
        "tipeData": "enum('L','P')",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "kewarganegaraan",
        "namaEntitas": "tenor",
        "alias": "kewarganegaraan",
        "definisi": "kewarganegaraan tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "kompetensi",
        "namaEntitas": "tenor",
        "alias": "kompetensi",
        "definisi": "kompetensi lain yang dimiliki tenaga keolahragaan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "asal_wilayah",
        "namaEntitas": "tenor",
        "alias": "asal_wilayah",
        "definisi": "asal wilayah tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "foto",
        "namaEntitas": "tenor",
        "alias": "foto",
        "definisi": "foto identitas diri tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id",
        "namaEntitas": "atlet_pelatih",
        "alias": "id",
        "definisi": "ID unik relasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "atlet_pelatih",
        "alias": "id_tenor",
        "definisi": "ID unik tenaga olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_pelatih",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "peran",
        "namaEntitas": "atlet_pelatih",
        "alias": "peran",
        "definisi": "Peran pelatih",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_mulai",
        "namaEntitas": "atlet_pelatih",
        "alias": "tanggal_mulai",
        "definisi": "Tanggal mulai kontrak",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_selesai",
        "namaEntitas": "atlet_pelatih",
        "alias": "tanggal_selesai",
        "definisi": "Tanggal selesai kontrak",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_penugasan",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_penugasan",
        "definisi": "ID unik penugasan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_tenor",
        "definisi": "ID unik tenor",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tgl_mulai",
        "namaEntitas": "riwayat_penugasan",
        "alias": "tgl_mulai",
        "definisi": "Tanggal mulai penugasan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tgl_selesai",
        "namaEntitas": "riwayat_penugasan",
        "alias": "tgl_selesai",
        "definisi": "Tanggal selesai penugasan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "peran",
        "namaEntitas": "riwayat_penugasan",
        "alias": "peran",
        "definisi": "Peran/Jabatan penugasan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_riwayat_sertifikasi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "id_riwayat_sertifikasi",
        "definisi": "ID unik sertifikasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "id_tenor",
        "definisi": "ID unik tenor",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "level_sertifikasi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "level_sertifikasi",
        "definisi": "Tingkat Sertifikasi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_sertifikasi_pelatihan",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "nama_sertifikasi_pelatihan",
        "definisi": "Nama sertifikasi atau pelatihan yang diikuti",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "penyelenggara",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "penyelenggara",
        "definisi": "Lembaga Penyelenggara sertifikasi",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor_sertifikat",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "nomor_sertifikat",
        "definisi": "Nomor Sertifikat resmi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_berlaku",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "tanggal_berlaku",
        "definisi": "Batas masa berlaku sertifikasi",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_sertifikat",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "tanggal_sertifikat",
        "definisi": "Tanggal diterbitkannya sertifikat",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "profesi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "profesi",
        "definisi": "Bidang Profesi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "main_lisensi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "main_lisensi",
        "definisi": "Apakah lisensi utama",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_tenor_pendidikan",
        "namaEntitas": "tenor_pendidikan",
        "alias": "id_tenor_pendidikan",
        "definisi": "ID unik data pendididkan tenaga keolahragaan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "tenor_pendidikan",
        "alias": "id_tenor",
        "definisi": "ID unik data tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenjang_pendidikan",
        "namaEntitas": "tenor_pendidikan",
        "alias": "jenjang_pendidikan",
        "definisi": "Nama jenjang pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama pendidikan",
        "namaEntitas": "tenor_pendidikan",
        "alias": "nama pendidikan",
        "definisi": "Nama pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "21",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "prodi",
        "namaEntitas": "tenor_pendidikan",
        "alias": "prodi",
        "definisi": "Nama Program studi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "provinsi",
        "namaEntitas": "tenor_pendidikan",
        "alias": "provinsi",
        "definisi": "Nama Provinsi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "negara",
        "namaEntitas": "tenor_pendidikan",
        "alias": "negara",
        "definisi": "Negara",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-003": {
    "step1Informasi": {
      "nama": "lembaga",
      "deskripsi": "Master data lembaga keolahragaan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data lembaga Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "lembaga",
        "definisi": "Master data lembaga keolahragaan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_lembaga",
        "namaEntitas": "lembaga",
        "alias": "id_lembaga",
        "definisi": "ID unik lembaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_lembaga",
        "namaEntitas": "lembaga",
        "alias": "jenis_lembaga",
        "definisi": "bentuk lembaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_lembaga",
        "namaEntitas": "lembaga",
        "alias": "nama_lembaga",
        "definisi": "nama dari lembaga",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "website_url",
        "namaEntitas": "lembaga",
        "alias": "website_url",
        "definisi": "alamat website resmi lembaga",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-004": {
    "step1Informasi": {
      "nama": "level_talenta",
      "deskripsi": "Master data level_talenta",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data level_talenta Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "level_talenta",
        "definisi": "Master data level_talenta"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_talenta",
        "namaEntitas": "level_talenta",
        "alias": "id_talenta",
        "definisi": "ID unik level_talenta",
        "tipeData": "Int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "versi_level",
        "namaEntitas": "level_talenta",
        "alias": "versi_level",
        "definisi": "Versi standar level pencapaian",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_level",
        "namaEntitas": "level_talenta",
        "alias": "nama_level",
        "definisi": "Nama tingkatan level talenta",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-005": {
    "step1Informasi": {
      "nama": "pelatnas",
      "deskripsi": "Tabel untuk menyimpan data Pemusatan Latihan Nasional",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pelatnas Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pelatnas",
        "definisi": "Tabel untuk menyimpan data Pemusatan Latihan Nasional"
      },
      {
        "namaEntitas": "pelatnas_atlet",
        "definisi": "Tabel untuk menyimpan data atlet Pemusatan Latihan Nasional"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id",
        "namaEntitas": "pelatnas",
        "alias": "id",
        "definisi": "ID unik Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama",
        "namaEntitas": "pelatnas",
        "alias": "nama",
        "definisi": "Nama pelatnas",
        "tipeData": "varchar",
        "formatPanjang": "150",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "lokasi",
        "namaEntitas": "pelatnas",
        "alias": "lokasi",
        "definisi": "Lokasi pelatnas",
        "tipeData": "varchar",
        "formatPanjang": "150",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun_mulai",
        "namaEntitas": "pelatnas",
        "alias": "tahun_mulai",
        "definisi": "Tahun mulai",
        "tipeData": "year",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun_selesai",
        "namaEntitas": "pelatnas",
        "alias": "tahun_selesai",
        "definisi": "Tahun selesai",
        "tipeData": "year",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "keterangan",
        "namaEntitas": "pelatnas",
        "alias": "keterangan",
        "definisi": "Keterangan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "created_at",
        "namaEntitas": "pelatnas",
        "alias": "created_at",
        "definisi": "Data dibuat",
        "tipeData": "timestamp",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id",
        "namaEntitas": "pelatnas_atlet",
        "alias": "id",
        "definisi": "ID unik atlet Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "10",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "pelatnas_id",
        "namaEntitas": "pelatnas_atlet",
        "alias": "pelatnas_id",
        "definisi": "ID unik Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "10",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pelatnas_atlet",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tahun",
        "definisi": "Tahun",
        "tipeData": "year",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "pelatnas_atlet",
        "alias": "status",
        "definisi": "Status atlet di pelatnas",
        "tipeData": "enum('aktif', 'cadangan', 'alumni')",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_gabung",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tanggal_gabung",
        "definisi": "Tahun gabung",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_keluar",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tanggal_keluar",
        "definisi": "Tahun keluar",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "keterangan",
        "namaEntitas": "pelatnas_atlet",
        "alias": "keterangan",
        "definisi": "Keterangan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "created_at",
        "namaEntitas": "pelatnas_atlet",
        "alias": "created_at",
        "definisi": "Data dibuat",
        "tipeData": "timestamp",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-006": {
    "step1Informasi": {
      "nama": "reff_antro",
      "deskripsi": "Master data kategori pengukuran antropometri",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data reff_antro Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "reff_antro",
        "definisi": "Master data kategori pengukuran antropometri"
      },
      {
        "namaEntitas": "pengukuran_antro",
        "definisi": "Tabel untuk menyimpan data pengukuran antropometri"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_para_antro",
        "namaEntitas": "reff_antro",
        "alias": "id_para_antro",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "cat",
        "namaEntitas": "reff_antro",
        "alias": "cat",
        "definisi": "kategori pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_antro",
        "alias": "item",
        "definisi": "tem test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_antro",
        "alias": "active",
        "definisi": "status item pengukuran",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_antro",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_pengukuran_antro",
        "definisi": "ID unik pengukuran antropometri",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_antro",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_param_antro",
        "definisi": "ID uni parameter antropometri",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_antro",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_antro",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_antro",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_antro",
        "alias": "score",
        "definisi": "Skor antropometri",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-007": {
    "step1Informasi": {
      "nama": "reff_biomotorik",
      "deskripsi": "Master data kategori pengukuran biomotorik",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data reff_biomotorik Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "reff_biomotorik",
        "definisi": "Master data kategori pengukuran biomotorik"
      },
      {
        "namaEntitas": "pengukuran_biomotorik",
        "definisi": "Tabel untuk menyimpan data pengukuran biomotorik"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_param_biomotorik",
        "namaEntitas": "reff_biomotorik",
        "alias": "id_param_biomotorik",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "reff_biomotorik",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahrag",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_biomotorik",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "cat",
        "namaEntitas": "reff_biomotorik",
        "alias": "cat",
        "definisi": "kategori pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_biomotorik",
        "alias": "active",
        "definisi": "status item pengukuran",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "satuan",
        "namaEntitas": "reff_biomotorik",
        "alias": "satuan",
        "definisi": "satuan yang digunakan dalam pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_pengukuran_biomotorik",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_pengukuran_biomotorik",
        "definisi": "ID unik pengukuran biomotorik",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_biomotorik",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_param_biomotorik",
        "definisi": "ID uni parameter biomotorik",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "score",
        "definisi": "Skor antropometri",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-008": {
    "step1Informasi": {
      "nama": "reff_kebugaran",
      "deskripsi": "Master data kategori pengukuran kebugaran",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data reff_kebugaran Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "reff_kebugaran",
        "definisi": "Master data kategori pengukuran kebugaran"
      },
      {
        "namaEntitas": "pengukuran_kebugaran",
        "definisi": "Tabel untuk menyimpan data pengukuran kebugaran"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_param_kebugaran",
        "namaEntitas": "reff_kebugaran",
        "alias": "id_param_kebugaran",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_kebugaran",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "cat",
        "namaEntitas": "reff_kebugaran",
        "alias": "cat",
        "definisi": "kategori pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_kebugaran",
        "alias": "active",
        "definisi": "status item pengukuran",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "satuan",
        "namaEntitas": "reff_kebugaran",
        "alias": "satuan",
        "definisi": "satuan yang digunakan dalam pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_pengukuran_kebugaran",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_pengukuran_kebugaran",
        "definisi": "ID unik pengukuran kebugaran",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_kebugaran",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_param_kebugaran",
        "definisi": "ID unik parameter kebugaran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "score",
        "definisi": "Skor kebugaran",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-009": {
    "step1Informasi": {
      "nama": "reff_kesehatan",
      "deskripsi": "Master data kategori pengukuran kesehatan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data reff_kesehatan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "reff_kesehatan",
        "definisi": "Master data kategori pengukuran kesehatan"
      },
      {
        "namaEntitas": "pengukuran_kesehatan",
        "definisi": "Tabel untuk menyimpan data pengukuran kesehatan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_param_kesehatan",
        "namaEntitas": "reff_kesehatan",
        "alias": "id_param_kesehatan",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "cat",
        "namaEntitas": "reff_kesehatan",
        "alias": "cat",
        "definisi": "kategori pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "subcat",
        "namaEntitas": "reff_kesehatan",
        "alias": "subcat",
        "definisi": "sub kategori pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_kesehatan",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "satuan",
        "namaEntitas": "reff_kesehatan",
        "alias": "satuan",
        "definisi": "satuan yang digunakan dalam pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_pengukuran_kesehatan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_pengukuran_kesehatan",
        "definisi": "ID unik pengukuran kesehatan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_kesehatan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_param_kesehatan",
        "definisi": "ID unik parameter kesehatan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "score",
        "definisi": "Skor kesehatan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-010": {
    "step1Informasi": {
      "nama": "reff_psikologi",
      "deskripsi": "Master data kategori pengukuran psikologi",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data reff_psikologi Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "reff_psikologi",
        "definisi": "Master data kategori pengukuran psikologi"
      },
      {
        "namaEntitas": "pengukuran_psikologi",
        "definisi": "Tabel untuk menyimpan data pengukuran psikologi"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_param_psikologi",
        "namaEntitas": "reff_psikologi",
        "alias": "id_param_psikologi",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "cat",
        "namaEntitas": "reff_psikologi",
        "alias": "cat",
        "definisi": "Kategori psikologi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_psikologi",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "kode",
        "namaEntitas": "reff_psikologi",
        "alias": "kode",
        "definisi": "Kode instrumen psikologi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_psikologi",
        "alias": "active",
        "definisi": "Status keaktifan parameter",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_psikologi",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_pengukuran_psikologi",
        "definisi": "ID unik pengukuran psikologi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_psikologi",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_param_psikologi",
        "definisi": "ID unik parameter psikologi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "score",
        "definisi": "Skor psikologi",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-011": {
    "step1Informasi": {
      "nama": "reff_skill",
      "deskripsi": "Master data kategori pengukuran skill",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data reff_skill Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "reff_skill",
        "definisi": "Master data kategori pengukuran skill"
      },
      {
        "namaEntitas": "pengukuran_skill",
        "definisi": "Tabel untuk menyimpan data pengukuran skill"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_param_skill",
        "namaEntitas": "reff_skill",
        "alias": "id_param_skill",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "reff_skill",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_skill",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_item",
        "namaEntitas": "reff_skill",
        "alias": "jenis_item",
        "definisi": "Jenis item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_skill",
        "alias": "active",
        "definisi": "Status keaktifan parameter",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pengukuran_skill",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_pengukuran_skill",
        "definisi": "ID unik pengukuran skill",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_skill",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_param_skill",
        "definisi": "ID unik parameter skill",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_skill",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_skill",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_skill",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_skill",
        "alias": "score",
        "definisi": "Skor skill",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-012": {
    "step1Informasi": {
      "nama": "wadah_pembinaan",
      "deskripsi": "Master data wadah pembinaan olahragawan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data wadah_pembinaan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "wadah_pembinaan",
        "definisi": "Master data wadah pembinaan olahragawan"
      },
      {
        "namaEntitas": "detil_pembinaan",
        "definisi": "Tabel untuk menyimpan data histori pembinaan olahragawan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "wadah_pembinaan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "VARCHAR",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "singkatan",
        "namaEntitas": "wadah_pembinaan",
        "alias": "singkatan",
        "definisi": "versi pendek nama wadah",
        "tipeData": "VARCHAR",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama",
        "namaEntitas": "wadah_pembinaan",
        "alias": "nama",
        "definisi": "Nama Wadah pembinaan",
        "tipeData": "VARCHAR",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_wadah",
        "namaEntitas": "wadah_pembinaan",
        "alias": "jenis_wadah",
        "definisi": "jenis wadah pembinaan",
        "tipeData": "VARCHAR",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "deskripsi",
        "namaEntitas": "wadah_pembinaan",
        "alias": "deskripsi",
        "definisi": "uraian singkat wadah pembinaan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "periode",
        "namaEntitas": "wadah_pembinaan",
        "alias": "periode",
        "definisi": "Tahun/periode berjalannya pembinaan",
        "tipeData": "VARCHAR",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "wilayah",
        "namaEntitas": "wadah_pembinaan",
        "alias": "wilayah",
        "definisi": "kode wilayah wadah pembinaan beroperasi",
        "tipeData": "VARCHAR",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "alamat",
        "namaEntitas": "wadah_pembinaan",
        "alias": "alamat",
        "definisi": "alamat dari wadah pembinaan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_pembinaan",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_pembinaan",
        "definisi": "ID unik pendataan pembinaan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tgl_mulai",
        "namaEntitas": "detil_pembinaan",
        "alias": "tgl_mulai",
        "definisi": "Periode mulai pembinaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tgl_selesai",
        "namaEntitas": "detil_pembinaan",
        "alias": "tgl_selesai",
        "definisi": "Periode Akhir pembinaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "detil_pembinaan",
        "alias": "status",
        "definisi": "Status pembinaan olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-013": {
    "step1Informasi": {
      "nama": "atlet_cabor",
      "deskripsi": "Tabel untuk menyimpan data atlet cabang olahraga",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data atlet_cabor Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "atlet_cabor",
        "definisi": "Tabel untuk menyimpan data atlet cabang olahraga"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_atlet_cabor",
        "namaEntitas": "atlet_cabor",
        "alias": "id_atlet_cabor",
        "definisi": "ID unik atlet cabang olahraga",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "atlet_cabor",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_cabor",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor",
        "namaEntitas": "atlet_cabor",
        "alias": "nomor",
        "definisi": "Nomor cabang olahraga",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-014": {
    "step1Informasi": {
      "nama": "atlet_pelatih",
      "deskripsi": "Tabel untuk menyimpan data relasi pembinaan antara atlet dan pelatih",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data atlet_pelatih Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "atlet_pelatih",
        "definisi": "Tabel untuk menyimpan data relasi pembinaan antara atlet dan pelatih"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id",
        "namaEntitas": "atlet_pelatih",
        "alias": "id",
        "definisi": "ID unik relasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "atlet_pelatih",
        "alias": "id_tenor",
        "definisi": "ID unik tenaga olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_pelatih",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "peran",
        "namaEntitas": "atlet_pelatih",
        "alias": "peran",
        "definisi": "Peran pelatih",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_mulai",
        "namaEntitas": "atlet_pelatih",
        "alias": "tanggal_mulai",
        "definisi": "Tanggal mulai kontrak",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_selesai",
        "namaEntitas": "atlet_pelatih",
        "alias": "tanggal_selesai",
        "definisi": "Tanggal selesai kontrak",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-015": {
    "step1Informasi": {
      "nama": "atlet_pendidikan",
      "deskripsi": "Tabel untuk menyimpan data riwayat pendidikan atlet",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data atlet_pendidikan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "atlet_pendidikan",
        "definisi": "Tabel untuk menyimpan data riwayat pendidikan atlet"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_atlet_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "id_atlet_pendidikan",
        "definisi": "ID unik pendidikan atlet",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "id_pendidikan",
        "definisi": "ID unik pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenjang_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "jenjang_pendidikan",
        "definisi": "Jenjang pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_pendidikan",
        "namaEntitas": "atlet_pendidikan",
        "alias": "nama_pendidikan",
        "definisi": "Nama pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "prodi",
        "namaEntitas": "atlet_pendidikan",
        "alias": "prodi",
        "definisi": "Nama program studi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "provinsi",
        "namaEntitas": "atlet_pendidikan",
        "alias": "provinsi",
        "definisi": "Nama provinsi",
        "tipeData": "varchar",
        "formatPanjang": "200",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "negara",
        "namaEntitas": "atlet_pendidikan",
        "alias": "negara",
        "definisi": "Nama negara",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-016": {
    "step1Informasi": {
      "nama": "detil_pembinaan",
      "deskripsi": "Tabel untuk menyimpan data histori pembinaan olahragawan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data detil_pembinaan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "detil_pembinaan",
        "definisi": "Tabel untuk menyimpan data histori pembinaan olahragawan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pembinaan",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_pembinaan",
        "definisi": "ID unik pendataan pembinaan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "detil_pembinaan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tgl_mulai",
        "namaEntitas": "detil_pembinaan",
        "alias": "tgl_mulai",
        "definisi": "Periode mulai pembinaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tgl_selesai",
        "namaEntitas": "detil_pembinaan",
        "alias": "tgl_selesai",
        "definisi": "Periode Akhir pembinaan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "detil_pembinaan",
        "alias": "status",
        "definisi": "Status pembinaan olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-017": {
    "step1Informasi": {
      "nama": "histori_prestasi",
      "deskripsi": "Tabel untuk menyimpan data histori prestasi olahragawan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data histori_prestasi Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "histori_prestasi",
        "definisi": "Tabel untuk menyimpan data histori prestasi olahragawan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_histori_prestasi",
        "namaEntitas": "histori_prestasi",
        "alias": "id_histori_prestasi",
        "definisi": "ID unik histori prestasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "histori_prestasi",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_event",
        "namaEntitas": "histori_prestasi",
        "alias": "jenis_event",
        "definisi": "Nama Event",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "level_event",
        "namaEntitas": "histori_prestasi",
        "alias": "level_event",
        "definisi": "Level Event",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "kategori_event",
        "namaEntitas": "histori_prestasi",
        "alias": "kategori_event",
        "definisi": "Kategori Event",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_event",
        "namaEntitas": "histori_prestasi",
        "alias": "nama_event",
        "definisi": "Nama Event",
        "tipeData": "Varchar",
        "formatPanjang": "200",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "prestasi",
        "namaEntitas": "histori_prestasi",
        "alias": "prestasi",
        "definisi": "Nama Prestasi",
        "tipeData": "Varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor",
        "namaEntitas": "histori_prestasi",
        "alias": "nomor",
        "definisi": "Nomor cabang olahraga",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "peringkat",
        "namaEntitas": "histori_prestasi",
        "alias": "peringkat",
        "definisi": "peringkat",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "capaian_perolehan_score",
        "namaEntitas": "histori_prestasi",
        "alias": "capaian_perolehan_score",
        "definisi": "Skor",
        "tipeData": "Varchar",
        "formatPanjang": "200",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_penyelenggara",
        "namaEntitas": "histori_prestasi",
        "alias": "nama_penyelenggara",
        "definisi": "Nama penyelenggara",
        "tipeData": "Varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tempat_penyelenggaran",
        "namaEntitas": "histori_prestasi",
        "alias": "tempat_penyelenggaran",
        "definisi": "Lokasi",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "histori_prestasi",
        "alias": "tahun",
        "definisi": "Tahun perolehan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-018": {
    "step1Informasi": {
      "nama": "pelatnas_atlet",
      "deskripsi": "Tabel untuk menyimpan data atlet Pemusatan Latihan Nasional",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pelatnas_atlet Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pelatnas_atlet",
        "definisi": "Tabel untuk menyimpan data atlet Pemusatan Latihan Nasional"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id",
        "namaEntitas": "pelatnas_atlet",
        "alias": "id",
        "definisi": "ID unik atlet Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "10",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "pelatnas_id",
        "namaEntitas": "pelatnas_atlet",
        "alias": "pelatnas_id",
        "definisi": "ID unik Pemusatan Latihan Nasional",
        "tipeData": "int",
        "formatPanjang": "10",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pelatnas_atlet",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tahun",
        "definisi": "Tahun",
        "tipeData": "year",
        "formatPanjang": "4",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "status",
        "namaEntitas": "pelatnas_atlet",
        "alias": "status",
        "definisi": "Status atlet di pelatnas",
        "tipeData": "enum('aktif', 'cadangan', 'alumni')",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_gabung",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tanggal_gabung",
        "definisi": "Tahun gabung",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_keluar",
        "namaEntitas": "pelatnas_atlet",
        "alias": "tanggal_keluar",
        "definisi": "Tahun keluar",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "keterangan",
        "namaEntitas": "pelatnas_atlet",
        "alias": "keterangan",
        "definisi": "Keterangan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "created_at",
        "namaEntitas": "pelatnas_atlet",
        "alias": "created_at",
        "definisi": "Data dibuat",
        "tipeData": "timestamp",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-019": {
    "step1Informasi": {
      "nama": "pengukuran_antro",
      "deskripsi": "Tabel untuk menyimpan data pengukuran antropometri",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pengukuran_antro Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pengukuran_antro",
        "definisi": "Tabel untuk menyimpan data pengukuran antropometri"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pengukuran_antro",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_pengukuran_antro",
        "definisi": "ID unik pengukuran antropometri",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_antro",
        "namaEntitas": "pengukuran_antro",
        "alias": "id_param_antro",
        "definisi": "ID uni parameter antropometri",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_antro",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_antro",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_antro",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_antro",
        "alias": "score",
        "definisi": "Skor antropometri",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-020": {
    "step1Informasi": {
      "nama": "pengukuran_biomotorik",
      "deskripsi": "Tabel untuk menyimpan data pengukuran biomotorik",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pengukuran_biomotorik Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pengukuran_biomotorik",
        "definisi": "Tabel untuk menyimpan data pengukuran biomotorik"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pengukuran_biomotorik",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_pengukuran_biomotorik",
        "definisi": "ID unik pengukuran biomotorik",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_biomotorik",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "id_param_biomotorik",
        "definisi": "ID uni parameter biomotorik",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_biomotorik",
        "alias": "score",
        "definisi": "Skor antropometri",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-021": {
    "step1Informasi": {
      "nama": "pengukuran_kebugaran",
      "deskripsi": "Tabel untuk menyimpan data pengukuran kebugaran",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pengukuran_kebugaran Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pengukuran_kebugaran",
        "definisi": "Tabel untuk menyimpan data pengukuran kebugaran"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pengukuran_kebugaran",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_pengukuran_kebugaran",
        "definisi": "ID unik pengukuran kebugaran",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_kebugaran",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "id_param_kebugaran",
        "definisi": "ID unik parameter kebugaran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_kebugaran",
        "alias": "score",
        "definisi": "Skor kebugaran",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-022": {
    "step1Informasi": {
      "nama": "pengukuran_kesehatan",
      "deskripsi": "Tabel untuk menyimpan data pengukuran kesehatan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pengukuran_kesehatan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pengukuran_kesehatan",
        "definisi": "Tabel untuk menyimpan data pengukuran kesehatan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pengukuran_kesehatan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_pengukuran_kesehatan",
        "definisi": "ID unik pengukuran kesehatan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_kesehatan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "id_param_kesehatan",
        "definisi": "ID unik parameter kesehatan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_kesehatan",
        "alias": "score",
        "definisi": "Skor kesehatan",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-023": {
    "step1Informasi": {
      "nama": "pengukuran_psikologi",
      "deskripsi": "Tabel untuk menyimpan data pengukuran psikologi",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pengukuran_psikologi Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pengukuran_psikologi",
        "definisi": "Tabel untuk menyimpan data pengukuran psikologi"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pengukuran_psikologi",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_pengukuran_psikologi",
        "definisi": "ID unik pengukuran psikologi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_psikologi",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "id_param_psikologi",
        "definisi": "ID unik parameter psikologi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_psikologi",
        "alias": "score",
        "definisi": "Skor psikologi",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-024": {
    "step1Informasi": {
      "nama": "pengukuran_skill",
      "deskripsi": "Tabel untuk menyimpan data pengukuran skill",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data pengukuran_skill Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "pengukuran_skill",
        "definisi": "Tabel untuk menyimpan data pengukuran skill"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_pengukuran_skill",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_pengukuran_skill",
        "definisi": "ID unik pengukuran skill",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_param_skill",
        "namaEntitas": "pengukuran_skill",
        "alias": "id_param_skill",
        "definisi": "ID unik parameter skill",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "bulan",
        "namaEntitas": "pengukuran_skill",
        "alias": "bulan",
        "definisi": "Bulan test",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tahun",
        "namaEntitas": "pengukuran_skill",
        "alias": "tahun",
        "definisi": "Tahun test",
        "tipeData": "varchar",
        "formatPanjang": "6",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_tes",
        "namaEntitas": "pengukuran_skill",
        "alias": "tanggal_tes",
        "definisi": "Tanggal test",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "score",
        "namaEntitas": "pengukuran_skill",
        "alias": "score",
        "definisi": "Skor skill",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-025": {
    "step1Informasi": {
      "nama": "riwayat_penugasan",
      "deskripsi": "Tabel untuk menyimpan data riwayat penugasan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data riwayat_penugasan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "riwayat_penugasan",
        "definisi": "Tabel untuk menyimpan data riwayat penugasan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_penugasan",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_penugasan",
        "definisi": "ID unik penugasan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_tenor",
        "definisi": "ID unik tenor",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tgl_mulai",
        "namaEntitas": "riwayat_penugasan",
        "alias": "tgl_mulai",
        "definisi": "Tanggal mulai penugasan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tgl_selesai",
        "namaEntitas": "riwayat_penugasan",
        "alias": "tgl_selesai",
        "definisi": "Tanggal selesai penugasan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "peran",
        "namaEntitas": "riwayat_penugasan",
        "alias": "peran",
        "definisi": "Peran/Jabatan penugasan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-026": {
    "step1Informasi": {
      "nama": "riwayat_sertifikasi",
      "deskripsi": "Tabel untuk menyimpan data riwayat sertifikasi",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data riwayat_sertifikasi Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "riwayat_sertifikasi",
        "definisi": "Tabel untuk menyimpan data riwayat sertifikasi"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_riwayat_sertifikasi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "id_riwayat_sertifikasi",
        "definisi": "ID unik sertifikasi",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "id_tenor",
        "definisi": "ID unik tenor",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "level_sertifikasi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "level_sertifikasi",
        "definisi": "Tingkat Sertifikasi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_sertifikasi_pelatihan",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "nama_sertifikasi_pelatihan",
        "definisi": "Nama sertifikasi atau pelatihan yang diikuti",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "penyelenggara",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "penyelenggara",
        "definisi": "Lembaga Penyelenggara sertifikasi",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor_sertifikat",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "nomor_sertifikat",
        "definisi": "Nomor Sertifikat resmi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_berlaku",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "tanggal_berlaku",
        "definisi": "Batas masa berlaku sertifikasi",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tanggal_sertifikat",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "tanggal_sertifikat",
        "definisi": "Tanggal diterbitkannya sertifikat",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "profesi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "profesi",
        "definisi": "Bidang Profesi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "main_lisensi",
        "namaEntitas": "riwayat_sertifikasi",
        "alias": "main_lisensi",
        "definisi": "Apakah lisensi utama",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-027": {
    "step1Informasi": {
      "nama": "tenor_pendidikan",
      "deskripsi": "Tabel untuk menyimpan data Pendidikan Tenaga Keolahragaan",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data tenor_pendidikan Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "tenor_pendidikan",
        "definisi": "Tabel untuk menyimpan data Pendidikan Tenaga Keolahragaan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_tenor_pendidikan",
        "namaEntitas": "tenor_pendidikan",
        "alias": "id_tenor_pendidikan",
        "definisi": "ID unik data pendididkan tenaga keolahragaan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "tenor_pendidikan",
        "alias": "id_tenor",
        "definisi": "ID unik data tenaga keolahragaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenjang_pendidikan",
        "namaEntitas": "tenor_pendidikan",
        "alias": "jenjang_pendidikan",
        "definisi": "Nama jenjang pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama pendidikan",
        "namaEntitas": "tenor_pendidikan",
        "alias": "nama pendidikan",
        "definisi": "Nama pendidikan",
        "tipeData": "varchar",
        "formatPanjang": "21",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "prodi",
        "namaEntitas": "tenor_pendidikan",
        "alias": "prodi",
        "definisi": "Nama Program studi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "provinsi",
        "namaEntitas": "tenor_pendidikan",
        "alias": "provinsi",
        "definisi": "Nama Provinsi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "negara",
        "namaEntitas": "tenor_pendidikan",
        "alias": "negara",
        "definisi": "Negara",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-028": {
    "step1Informasi": {
      "nama": "atlet_disabilitas",
      "deskripsi": "Master Data atlet disabilitas",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data atlet_disabilitas Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "atlet_disabilitas",
        "definisi": "Master Data atlet disabilitas"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_klasifikasi",
        "namaEntitas": "atlet_disabilitas",
        "alias": "id_klasifikasi",
        "definisi": "ID unik klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_disabilitas",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      }
    ]
  },
  "DS-PORA-029": {
    "step1Informasi": {
      "nama": "cabor",
      "deskripsi": "Master Data Cabang Olahrgaa sebuah tabel utama berisikan atribut-atribut cabang olahraga",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data cabor Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "cabor",
        "definisi": "Master Data Cabang Olahrgaa sebuah tabel utama berisikan atribut-atribut cabang olahraga"
      },
      {
        "namaEntitas": "reff_biomotorik",
        "definisi": "Master data kategori pengukuran biomotorik"
      },
      {
        "namaEntitas": "reff_skill",
        "definisi": "Master data kategori pengukuran skill"
      },
      {
        "namaEntitas": "klasifikasi",
        "definisi": "Master data klasifikasi disabilitas"
      },
      {
        "namaEntitas": "atlet_cabor",
        "definisi": "Tabel untuk menyimpan data atlet cabang olahraga"
      },
      {
        "namaEntitas": "riwayat_penugasan",
        "definisi": "Tabel untuk menyimpan data riwayat penugasan"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_param_biomotorik",
        "namaEntitas": "reff_biomotorik",
        "alias": "id_param_biomotorik",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "reff_biomotorik",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahrag",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_biomotorik",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "cat",
        "namaEntitas": "reff_biomotorik",
        "alias": "cat",
        "definisi": "kategori pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_biomotorik",
        "alias": "active",
        "definisi": "status item pengukuran",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "satuan",
        "namaEntitas": "reff_biomotorik",
        "alias": "satuan",
        "definisi": "satuan yang digunakan dalam pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_param_skill",
        "namaEntitas": "reff_skill",
        "alias": "id_param_skill",
        "definisi": "ID unik test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "reff_skill",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "item",
        "namaEntitas": "reff_skill",
        "alias": "item",
        "definisi": "item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_item",
        "namaEntitas": "reff_skill",
        "alias": "jenis_item",
        "definisi": "Jenis item test pengukuran",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "active",
        "namaEntitas": "reff_skill",
        "alias": "active",
        "definisi": "Status keaktifan parameter",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_atlet_cabor",
        "namaEntitas": "atlet_cabor",
        "alias": "id_atlet_cabor",
        "definisi": "ID unik atlet cabang olahraga",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "atlet_cabor",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_cabor",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nomor",
        "namaEntitas": "atlet_cabor",
        "alias": "nomor",
        "definisi": "Nomor cabang olahraga",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_penugasan",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_penugasan",
        "definisi": "ID unik penugasan",
        "tipeData": "int",
        "formatPanjang": "11",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_wadah",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_wadah",
        "definisi": "ID unik wadah pembinaan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_tenor",
        "namaEntitas": "riwayat_penugasan",
        "alias": "id_tenor",
        "definisi": "ID unik tenor",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "tgl_mulai",
        "namaEntitas": "riwayat_penugasan",
        "alias": "tgl_mulai",
        "definisi": "Tanggal mulai penugasan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "tgl_selesai",
        "namaEntitas": "riwayat_penugasan",
        "alias": "tgl_selesai",
        "definisi": "Tanggal selesai penugasan",
        "tipeData": "date",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "peran",
        "namaEntitas": "riwayat_penugasan",
        "alias": "peran",
        "definisi": "Peran/Jabatan penugasan",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "cabor",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_lembaga",
        "namaEntitas": "cabor",
        "alias": "id_lembaga",
        "definisi": "ID unik kode IOCO",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "nama_cabor",
        "namaEntitas": "cabor",
        "alias": "nama_cabor",
        "definisi": "Nama Cabang Olahraga",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "nama_cabor_en",
        "namaEntitas": "cabor",
        "alias": "nama_cabor_en",
        "definisi": "Nama Cabang Olahraga dalam versi bahasa inggris",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "jenis",
        "namaEntitas": "cabor",
        "alias": "jenis",
        "definisi": "Kelompok Jenis cabang olarhaga",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "dbon",
        "namaEntitas": "cabor",
        "alias": "dbon",
        "definisi": "Status cabor apakah termasuk dalam desain besar olahraga nasional",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "ppon",
        "namaEntitas": "cabor",
        "alias": "ppon",
        "definisi": "Status cabor apakah termasuk dalam program PPON",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "olympic",
        "namaEntitas": "cabor",
        "alias": "olympic",
        "definisi": "Status cabor apakah termasuk cabor unggulan pada ajang olimpiade",
        "tipeData": "tinyint",
        "formatPanjang": "1",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "id_klasifikasi",
        "namaEntitas": "klasifikasi",
        "alias": "id_klasifikasi",
        "definisi": "ID unik klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "klasifikasi",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_disabilitas",
        "namaEntitas": "klasifikasi",
        "alias": "jenis_disabilitas",
        "definisi": "Jenis Disabilitas",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "klasifikasi_cabor",
        "namaEntitas": "klasifikasi",
        "alias": "klasifikasi_cabor",
        "definisi": "Kode Klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "deskripsi",
        "namaEntitas": "klasifikasi",
        "alias": "deskripsi",
        "definisi": "Deskripsi mengenai spesifikasi klasifikasi disabilitas",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  },
  "DS-PORA-030": {
    "step1Informasi": {
      "nama": "klasifikasi",
      "deskripsi": "Master data klasifikasi disabilitas",
      "tema": "Pendidikan dan Tenaga Kerja",
      "jenisData": "Data Induk",
      "klasifikasiRisiko": "Terbatas",
      "frekuensi": "Tahunan",
      "formatData": [
        "JSON"
      ],
      "dampakKerahasiaan": "sedang",
      "dampakIntegritas": "tinggi",
      "dampakKetersediaan": "sedang",
      "lisensi": "Creative Commons Attribution",
      "versi": "Permenpora Nomor 5 Tahun 2023",
      "standar": "Standar Data Statistik Nasional",
      "kodeReferensi": "Kode Wilayah Administrasi Pemerintahan (Kemendagri)",
      "tujuanPemanfaatan": "Pengelolaan dan integrasi data klasifikasi Kemenpora",
      "kontak": "pusdatin@kemenpora.go.id / (021) 5738151"
    },
    "step2Entitas": [
      {
        "namaEntitas": "klasifikasi",
        "definisi": "Master data klasifikasi disabilitas"
      },
      {
        "namaEntitas": "atlet_disabilitas",
        "definisi": "Master Data atlet disabilitas"
      }
    ],
    "step3KamusData": [
      {
        "namaElemen": "id_klasifikasi",
        "namaEntitas": "atlet_disabilitas",
        "alias": "id_klasifikasi",
        "definisi": "ID unik klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_olahragawan",
        "namaEntitas": "atlet_disabilitas",
        "alias": "id_olahragawan",
        "definisi": "ID unik olahragawan",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_klasifikasi",
        "namaEntitas": "klasifikasi",
        "alias": "id_klasifikasi",
        "definisi": "ID unik klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": true,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "id_cabor",
        "namaEntitas": "klasifikasi",
        "alias": "id_cabor",
        "definisi": "ID unik cabang olahraga",
        "tipeData": "varchar",
        "formatPanjang": "50",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "jenis_disabilitas",
        "namaEntitas": "klasifikasi",
        "alias": "jenis_disabilitas",
        "definisi": "Jenis Disabilitas",
        "tipeData": "varchar",
        "formatPanjang": "255",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      },
      {
        "namaElemen": "klasifikasi_cabor",
        "namaEntitas": "klasifikasi",
        "alias": "klasifikasi_cabor",
        "definisi": "Kode Klasifikasi",
        "tipeData": "varchar",
        "formatPanjang": "100",
        "satuan": "-",
        "sifatKewajiban": "Optional",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Opsional"
      },
      {
        "namaElemen": "deskripsi",
        "namaEntitas": "klasifikasi",
        "alias": "deskripsi",
        "definisi": "Deskripsi mengenai spesifikasi klasifikasi disabilitas",
        "tipeData": "text",
        "formatPanjang": "-",
        "satuan": "-",
        "sifatKewajiban": "Mandatory",
        "isPrimaryKey": false,
        "idStandar": "-",
        "aturanValidasi": "Wajib diisi"
      }
    ]
  }
};

/**
 * 14 Entitas terelasi untuk klaster utama olahragawan (DS-PORA-001)
 */
export const kemenpora14Entities: KemenporaEntity[] = kemenporaMtnDatasetsJson['DS-PORA-001'].step2Entitas;

/**
 * 106 Elemen Kamus Data lengkap untuk klaster utama olahragawan (DS-PORA-001)
 */
export const kemenpora99KamusElements: KemenporaKamusElement[] = kemenporaMtnDatasetsJson['DS-PORA-001'].step3KamusData as KemenporaKamusElement[];
export const kemenpora106KamusElements: KemenporaKamusElement[] = kemenporaMtnDatasetsJson['DS-PORA-001'].step3KamusData as KemenporaKamusElement[];

/**
 * Daftar ID Dataset MTN yang memiliki entitas terelasi (multi-entitas & multi-kamus)
 */
export const relationalDatasetIds: string[] = [
  'DS-PORA-001', // olahragawan (14 entitas, 106 kamus)
  'DS-PORA-002', // tenor (5 entitas, 46 kamus)
  'DS-PORA-029', // cabor (6 entitas, 35 kamus)
  'DS-PORA-005', // pelatnas (2 entitas, 16 kamus)
  'DS-PORA-012', // wadah_pembinaan (2 entitas, 14 kamus)
  'DS-PORA-006', // reff_antro (2 entitas, 11 kamus)
  'DS-PORA-007', // reff_biomotorik (2 entitas, 13 kamus)
  'DS-PORA-008', // reff_kebugaran (2 entitas, 12 kamus)
  'DS-PORA-009', // reff_kesehatan (2 entitas, 12 kamus)
  'DS-PORA-010', // reff_psikologi (2 entitas, 12 kamus)
  'DS-PORA-011', // reff_skill (2 entitas, 12 kamus)
  'DS-PORA-030'  // klasifikasi (2 entitas, 7 kamus)
];

export interface RandomRelationalOptions {
  datasetId?: string;
  randomizeFields?: boolean;
  maxEntities?: number;
  maxElements?: number;
}

const VALID_TEMAS = [
  'Pendidikan dan Tenaga Kerja',
  'Pembangunan Daerah',
  'Pemerintahan Umum',
  'Budaya dan Agama'
];

const VALID_JENIS_DATA = ['Data Induk', 'Data Statistik'];
const VALID_FREKUENSI = ['Tahunan', 'Semesteran', 'Bulanan', 'Triwulan'];
const VALID_DAMPAK = ['rendah', 'sedang', 'tinggi'] as const;

/**
 * Menghasilkan payload dataset relasional yang dapat dirandomisasi field-fieldnya
 * dengan tetap menjaga konsistensi relasi entitas, kamus data, dan Primary Key resmi CSV MTN.
 */
export function generateRandomRelationalDatasetPayload(
  options: RandomRelationalOptions = {}
): RegistrasiDatasetPayload & { idDataset: string } {
  // Pilih dataset relasional secara acak jika datasetId tidak ditentukan
  const dsId = options.datasetId && kemenporaMtnDatasetsJson[options.datasetId]
    ? options.datasetId
    : relationalDatasetIds[Math.floor(Math.random() * relationalDatasetIds.length)];

  const base = kemenporaMtnDatasetsJson[dsId] || kemenporaMtnDatasetsJson['DS-PORA-001'];
  const randomize = options.randomizeFields !== false;

  const randCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  const timestamp = Date.now().toString().slice(-4);
  const tag = `${randCode}-${timestamp}`;

  // 1. Randomisasi / penyesuaian field Step 1 (Informasi Dataset)
  const tema = randomize ? VALID_TEMAS[Math.floor(Math.random() * VALID_TEMAS.length)] : base.step1Informasi.tema;
  const jenisData = randomize ? VALID_JENIS_DATA[Math.floor(Math.random() * VALID_JENIS_DATA.length)] : base.step1Informasi.jenisData;
  const frekuensi = randomize ? VALID_FREKUENSI[Math.floor(Math.random() * VALID_FREKUENSI.length)] : base.step1Informasi.frekuensi;
  const dampakKerahasiaan = randomize ? VALID_DAMPAK[Math.floor(Math.random() * VALID_DAMPAK.length)] : base.step1Informasi.dampakKerahasiaan;
  const dampakIntegritas = 'tinggi';
  const dampakKetersediaan = randomize ? VALID_DAMPAK[Math.floor(Math.random() * VALID_DAMPAK.length)] : base.step1Informasi.dampakKetersediaan;

  const nama = randomize
    ? `${base.step1Informasi.nama} [${tag}]`
    : base.step1Informasi.nama;

  const deskripsi = randomize
    ? `${base.step1Informasi.deskripsi} (Pembaruan Terpadu Klaster ${dsId} Tahun ${new Date().getFullYear()})`.slice(0, 255)
    : base.step1Informasi.deskripsi;

  const kontak = randomize
    ? `pusdatin-${tag.toLowerCase()}@kemenpora.go.id / (021) 5738151`
    : base.step1Informasi.kontak;

  // 2. Step 2 (Entitas Data): Entitas induk wajib di posisi pertama, entitas relasi di bawahnya
  const primaryEntity = base.step2Entitas[0];
  const relatedEntities = base.step2Entitas.slice(1);

  let selectedEntities: KemenporaEntity[] = [primaryEntity];
  if (relatedEntities.length > 0) {
    if (options.maxEntities && options.maxEntities < base.step2Entitas.length) {
      const shuffled = [...relatedEntities].sort(() => 0.5 - Math.random());
      const takeCount = Math.max(1, Math.min(options.maxEntities - 1, relatedEntities.length));
      selectedEntities = [primaryEntity, ...shuffled.slice(0, takeCount)];
    } else {
      selectedEntities = [...base.step2Entitas];
    }
  }

  const selectedEntityNames = new Set(selectedEntities.map(e => e.namaEntitas));

  // 3. Step 3 (Kamus Data): Memfilter hanya elemen dari entitas terpilih di Step 2
  const candidateElements = base.step3KamusData.filter(el => selectedEntityNames.has(el.namaEntitas));
  const pkElement = candidateElements.find(el => el.isPrimaryKey) || candidateElements[0];

  let selectedElements = candidateElements;
  if (options.maxElements && options.maxElements < candidateElements.length) {
    const nonPk = candidateElements.filter(el => el !== pkElement).sort(() => 0.5 - Math.random());
    selectedElements = [pkElement, ...nonPk.slice(0, options.maxElements - 1)];
  }

  const step3KamusData = selectedElements.map(el => ({
    ...el,
    isPrimaryKey: Boolean(el.isPrimaryKey),
    definisi: (el.definisi || '').slice(0, 255),
    aturanValidasi: randomize && el.sifatKewajiban === 'Mandatory'
      ? 'Wajib diisi dan tervalidasi standar MTN'
      : (el.aturanValidasi || (el.sifatKewajiban === 'Mandatory' ? 'Wajib diisi' : 'Opsional'))
  }));

  return {
    idDataset: dsId,
    step1Informasi: {
      ...base.step1Informasi,
      nama,
      deskripsi,
      tema,
      jenisData,
      frekuensi,
      dampakKerahasiaan,
      dampakIntegritas,
      dampakKetersediaan,
      kontak
    },
    step2Entitas: selectedEntities.map(e => ({
      namaEntitas: e.namaEntitas,
      definisi: (e.definisi || '').slice(0, 255)
    })),
    step3KamusData
  };
}

/**
 * Mengambil payload registrasi dataset dari data JSON Kemenpora MTN
 * @param datasetId ID Dataset (contoh: 'DS-PORA-001', 'DS-PORA-002', dst). Default: 'DS-PORA-001'
 */
export function getKemenporaDatasetPayload(datasetId: string = 'DS-PORA-001'): RegistrasiDatasetPayload {
  const ds = kemenporaMtnDatasetsJson[datasetId] || kemenporaMtnDatasetsJson['DS-PORA-001'];
  return {
    step1Informasi: { ...ds.step1Informasi },
    step2Entitas: ds.step2Entitas.map(e => ({ ...e })),
    step3KamusData: ds.step3KamusData.map(k => ({ ...k }))
  };
}

/**
 * Mengembalikan seluruh 30 dataset MTN yang tersedia
 */
export function getAllKemenporaDatasets(): Record<string, RegistrasiDatasetPayload> {
  return kemenporaMtnDatasetsJson;
}
