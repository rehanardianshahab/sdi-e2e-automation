import { GoogleGenAI } from '@google/genai';
import * as dotenv from 'dotenv';
import { FALLBACK_FAKE_DATA, getDynamicRelationalSdiPayload } from './fallback-fake-data.js';
import { SdiAutomationPayload } from '../schemas/sdi-e2e.schema.js';
import { sanitizePayload } from '../utils/page-error-guard.js';
import { resolveInstansiContext } from '../utils/instansi-helper.js';

dotenv.config();

export async function generateSdiE2EPayload(
  customTopic?: string,
  userEmail?: string
): Promise<SdiAutomationPayload> {
  const apiKey = process.env.GEMINI_API_KEY;
  const useAi = process.env.USE_AI_GENERATOR === 'true';

  const instansiCtx = resolveInstansiContext(userEmail);
  const topic = customTopic || process.env.AI_SCENARIO_TOPIC || instansiCtx.defaultTopic;

  if (!useAi || !apiKey || apiKey === 'MASUKKAN_GEMINI_API_KEY_ANDA_DI_SINI') {
    return sanitizePayload(getDynamicRelationalSdiPayload({ randomizeFields: true }), userEmail);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
Buatkan data pengisian form End-to-End Portal Satu Data Indonesia (SDI) bertema: "${topic}".
Output HARUS JSON objek lengkap dengan 4 key utama: "kebutuhanData", "registrasiDataset", "registrasiLayananLID", dan "pengajuanAksesLID".

=== ATURAN MUTLAK INSTANSI ===
Instansi yang diizinkan di seluruh payload HANYA DUA:
1. Kementerian Dalam Negeri (Kemendagri) - sebagai Pengusul / Pemohon
2. Kementerian Pemuda dan Olahraga (Kemenpora) - sebagai Target Instansi / Walidata & Produsen Data
DILARANG KERAS memunculkan atau memilih instansi lain di luar Kemendagri dan Kemenpora!

=== KONTEKS HUBUNGAN INSTANSI PENGUSUL & TARGET ===
Instansi Pengusul yang login : ${instansiCtx.loginInstansiName} (${instansiCtx.loginEmail})
Instansi Target yang dituju  : ${instansiCtx.targetInstansi}
- kebutuhanData.instansiIndikasi HARUS: "${instansiCtx.targetInstansi}"
- kebutuhanData.produsenData HARUS unit di bawah ${instansiCtx.targetInstansi} (misal "${instansiCtx.targetProdusenData}")
- kebutuhanData.waliData HARUS unit di ${instansiCtx.targetInstansi} (misal "${instansiCtx.targetWaliData}")

Pastikan seluruh field mematuhi batasan karakter dan ENUM berikut secara ketat (Sesuai Kertas Kerja CSV MTN Kemenpora):
1. kebutuhanData:
   - namaData: nama dataset MTN dari CSV B2 (misal "olahragawan", "tenor", dsb).
   - instansiIndikasi: "${instansiCtx.targetInstansi}".
   - produsenData: "${instansiCtx.targetProdusenData}".
   - waliData: "${instansiCtx.targetWaliData}".
   - tujuanPengusulan: maksimal 255 karakter (sinkronisasi data atlet, tenaga keolahragaan, dan talenta olahraga daerah ${instansiCtx.loginInstansiName} dengan ${instansiCtx.targetInstansi}).
   - catatanReviewSekretariat: persetujuan usulan.
2. registrasiDataset:
   - step1Informasi.nama: nama dataset resmi dari CSV B2 (misal "olahragawan").
   - step1Informasi.deskripsi: deskripsi resmi dari CSV B2 (misal "Tabel untuk menyimpan data olahragawan"), MAKSIMAL 255 KARAKTER.
   - step1Informasi.tema: "Pendidikan dan Tenaga Kerja".
   - step1Informasi.jenisData: "Data Induk".
   - step1Informasi.klasifikasiRisiko: "Terbatas".
   - step1Informasi.frekuensi: "Tahunan".
   - step1Informasi.formatData: ["JSON"].
   - dampakKerahasiaan, dampakIntegritas, dampakKetersediaan: "sedang" | "tinggi" | "sedang".
   - step2Entitas: entitas terelasi dari CSV B3 (contoh untuk olahragawan: olahragawan, pelatnas_atlet, atlet_cabor, atlet_disabilitas, detil_pembinaan, atlet_pelatih, atlet_pendidikan, histori_prestasi, pengukuran_skill, pengukuran_biomotorik, pengukuran_antro, pengukuran_kebugaran, pengukuran_psikologi, pengukuran_kesehatan).
   - step3KamusData: elemen kamus data dari CSV B4 dengan penentuan Primary Key (isPrimaryKey: true pada "id_olahragawan").
3. registrasiLayananLID:
   - apiTitle: "Layanan Interoperabilitas Data Olahragawan dan Talenta Olahraga Kemenpora",
   - apiName: "api-mtn-olahragawan-kemenpora-v1",
   - apiDesc: "Layanan REST API melalui SPLP untuk pertukaran data olahragawan, pelatnas, histori prestasi, dan pengukuran atlet Kemenpora.",
   - exchangeMethod: "REST API",
   - format: "JSON",
   - keamanan: "Melalui Gateway SPLP (Kredensial Khusus)",
   - endpointUrl: "https://splp.layanan.go.id/kemenpora/v1/olahragawan",
   - documentationUrl: "https://api-docs.kemenpora.go.id/openapi/olahragawan.json",
   - version: "1.0.0",
   - slaAvailability: "99.9%".
4. pengajuanAksesLID:
   - classificationType: "terbatas",
   - peranIndex: 1,
   - peranLabel: "Produsen Data (Mendukung produksi data resmi instansi)",
   - namaSistem: "Sistem Informasi Pemerintahan Daerah & Kependudukan (SIPD Kemendagri)",
   - layananDiminta: "Layanan Interoperabilitas Data Olahragawan dan Talenta Olahraga Kemenpora",
   - levelData: "dataset",
   - tujuanPenggunaan: "Menyinkronkan data olahragawan, pelatih, dan pembinaan atlet daerah dari Kemenpora dengan profil kependudukan daerah di Kemendagri.",
   - dasarKewenangan: "Peraturan Presiden Nomor 39 Tahun 2019 tentang Satu Data Indonesia dan Undang-Undang Nomor 11 Tahun 2022 tentang Keolahragaan.",
   - granularitas: "Makro",
   - periodeAwal: "2026-11-10",
   - periodeAkhir: "2026-11-25",
   - frekuensiAkses: "1000 request/hari",
   - metodePertukaran: "Web Service / REST API (SPLP)",
   - komitmenKeamanan: "Koneksi Terenkripsi TLS 1.3 via Gateway SPLP, autentikasi OAuth2 Client Credentials, IP Whitelist, dan pencatatan log audit."
    `.trim();

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) return sanitizePayload(getDynamicRelationalSdiPayload({ randomizeFields: true }), userEmail);
    const parsed = JSON.parse(text) as Partial<SdiAutomationPayload>;
    return sanitizePayload(parsed, userEmail);
  } catch (err: any) {
    console.error(`[Generator] Gagal menghubungi Gemini API: ${err.message}. Menggunakan payload relasional MTN acak.`);
    return sanitizePayload(getDynamicRelationalSdiPayload({ randomizeFields: true }), userEmail);
  }
}
