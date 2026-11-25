import { SdiAutomationPayload, RegistrasiDatasetPayload } from '../schemas/sdi-e2e.schema.js';
import {
  kemenporaMtnDatasetsJson,
  getKemenporaDatasetPayload,
  getAllKemenporaDatasets,
  generateRandomRelationalDatasetPayload,
  RandomRelationalOptions,
  relationalDatasetIds
} from './kemenpora-mtn-data.js';

export {
  getKemenporaDatasetPayload,
  getAllKemenporaDatasets,
  generateRandomRelationalDatasetPayload,
  relationalDatasetIds
};

/**
 * Menghasilkan payload SDI E2E lengkap yang relasional dan dapat dirandomisasi fieldnya
 */
export function getDynamicRelationalSdiPayload(
  options: RandomRelationalOptions = {}
): SdiAutomationPayload {
  const mergedOptions: RandomRelationalOptions = {
    randomizeFields: false,
    ...options
  };
  const ds = generateRandomRelationalDatasetPayload(mergedOptions);
  const datasetTitle = ds.step1Informasi.nama;

  return {
    kebutuhanData: {
      namaData: datasetTitle,
      instansiIndikasi: "KEMENTERIAN PEMUDA DAN OLAHRAGA",
      produsenData: "Asisten Deputi Tenaga dan Organisasi Olahraga Prestasi",
      waliData: "Pusat Data dan Sistem Informasi Kemenpora (Pusdatin Kemenpora)",
      tujuanPengusulan: `Sinkronisasi dan integrasi data ${ds.step1Informasi.nama} Kemenpora dengan profil kependudukan daerah Kemendagri.`.slice(0, 255),
      catatanReviewSekretariat: `Usulan kebutuhan data ${ds.step1Informasi.nama} telah diverifikasi sesuai prioritas Satu Data Indonesia dan disetujui untuk disediakan Kemenpora.`.slice(0, 255)
    },
    registrasiDataset: ds,
    registrasiLayananLID: {
      apiTitle: `Layanan Interoperabilitas Data ${ds.step1Informasi.nama} Kemenpora`.slice(0, 100),
      apiName: `api-mtn-${ds.idDataset.toLowerCase()}-v1`,
      apiDesc: `Layanan REST API melalui SPLP untuk pertukaran data ${ds.step1Informasi.nama} Kemenpora.`.slice(0, 255),
      exchangeMethod: "REST API",
      format: "JSON",
      keamanan: "Melalui Gateway SPLP (Kredensial Khusus)",
      endpointUrl: `https://splp.layanan.go.id/kemenpora/v1/${ds.step1Informasi.nama.toLowerCase().replace(/[^a-z0-9_-]/g, '-')}`,
      documentationUrl: `https://api-docs.kemenpora.go.id/openapi/${ds.idDataset.toLowerCase()}.json`,
      version: "1.0.0",
      slaAvailability: "99.9%"
    },
    pengajuanAksesLID: {
      classificationType: "terbatas",
      peranIndex: 1,
      peranLabel: "Produsen Data (Mendukung produksi data resmi instansi)",
      namaSistem: "Sistem Informasi Pemerintahan Daerah & Kependudukan (SIPD Kemendagri)",
      layananDiminta: `Layanan Interoperabilitas Data ${ds.step1Informasi.nama} Kemenpora`,
      levelData: "dataset",
      tujuanPenggunaan: `Menyinkronkan data ${ds.step1Informasi.nama} dari Kemenpora dengan profil kependudukan daerah di Kemendagri.`,
      dasarKewenangan: "Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia dan Undang-Undang Nomor 11 Tahun 2022 tentang Keolahragaan.",
      granularitas: "Makro",
      periodeAwal: "2026-11-10",
      periodeAkhir: "2026-11-25",
      frekuensiAkses: "1000 request/hari",
      metodePertukaran: "Web Service / REST API (SPLP)",
      komitmenKeamanan: "Koneksi Terenkripsi TLS 1.3 via Gateway SPLP, autentikasi OAuth2 Client Credentials, IP Whitelist, dan pencatatan log audit."
    }
  };
}

const defaultKemenporaRegistrasi = getKemenporaDatasetPayload('DS-PORA-001');

/**
 * Fallback fake data untuk Portal SDI.
 * Default ini disiapkan untuk skenario Pengusul = Kemendagri ➔ Target Instansi = Kemenpora.
 * Data registrasi dataset diambil langsung dari hasil ekstraksi resmi CSV Kemenpora MTN (DS-PORA-001).
 */
export const FALLBACK_FAKE_DATA: SdiAutomationPayload = {
  kebutuhanData: {
    namaData: "olahragawan",
    instansiIndikasi: "KEMENTERIAN PEMUDA DAN OLAHRAGA",
    produsenData: "Asisten Deputi Tenaga dan Organisasi Olahraga Prestasi",
    waliData: "Pusat Data dan Sistem Informasi Kemenpora (Pusdatin Kemenpora)",
    tujuanPengusulan: "Sinkronisasi dan pemadanan data atlet, tenaga keolahragaan, dan talenta olahraga daerah dengan profil kependudukan wilayah Kemendagri.",
    catatanReviewSekretariat: "Usulan kebutuhan data olahragawan dan manajemen talenta olahraga nasional telah sesuai dengan prioritas Satu Data Indonesia dan disetujui untuk disediakan oleh Kemenpora."
  },
  registrasiDataset: defaultKemenporaRegistrasi,
  registrasiLayananLID: {
    apiTitle: "Layanan Interoperabilitas Data Olahragawan dan Talenta Olahraga Kemenpora",
    apiName: "api-mtn-olahragawan-kemenpora-v1",
    apiDesc: "Layanan REST API melalui SPLP untuk pertukaran data olahragawan, pelatnas, histori prestasi, dan pengukuran atlet Kemenpora.",
    exchangeMethod: "REST API",
    format: "JSON",
    keamanan: "Melalui Gateway SPLP (Kredensial Khusus)",
    endpointUrl: "https://splp.layanan.go.id/kemenpora/v1/olahragawan",
    documentationUrl: "https://api-docs.kemenpora.go.id/openapi/olahragawan.json",
    version: "1.0.0",
    slaAvailability: "99.9%"
  },
  pengajuanAksesLID: {
    classificationType: "terbatas",
    peranIndex: 1,
    peranLabel: "Produsen Data (Mendukung produksi data resmi instansi)",
    namaSistem: "Sistem Informasi Pemerintahan Daerah & Kependudukan (SIPD Kemendagri)",
    layananDiminta: "Layanan Interoperabilitas Data Olahragawan dan Talenta Olahraga Kemenpora",
    levelData: "dataset",
    tujuanPenggunaan: "Menyinkronkan data olahragawan, pelatih, dan pembinaan atlet daerah dari Kemenpora dengan profil kependudukan daerah di Kemendagri.",
    dasarKewenangan: "Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia dan Undang-Undang Nomor 11 Tahun 2022 tentang Keolahragaan.",
    granularitas: "Makro",
    periodeAwal: "2026-11-10",
    periodeAkhir: "2026-11-25",
    frekuensiAkses: "1000 request/hari",
    metodePertukaran: "Web Service / REST API (SPLP)",
    komitmenKeamanan: "Koneksi Terenkripsi TLS 1.3 via Gateway SPLP, autentikasi OAuth2 Client Credentials, IP Whitelist, dan pencatatan log audit."
  }
};
