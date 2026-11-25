import * as fs from 'fs';

const fullMap = JSON.parse(fs.readFileSync('reports/full-relational-mtn-map.json', 'utf-8'));

let tsContent = `// Auto-generated directly from Kemenpora MTN CSV files:
// B2. RegDataset .csv, B3. RegEntitasData.csv, B4. RegKamusData.csv
import { RegistrasiDatasetPayload } from '../schemas/sdi-e2e.schema.js';

export interface KemenporaEntity {
  idData: string;
  idDataset: string;
  namaEntitas: string;
  definisi: string;
}

export interface KemenporaKamusElement {
  idElemen: string;
  idData: string;
  idDataset: string;
  namaEntitas: string;
  namaElemen: string;
  alias: string;
  definisi: string;
  satuan: string;
  tipeData: string;
  formatPanjang: string;
  sifatKewajiban: string;
  isPrimaryKey: boolean;
  idStandar: string;
  aturanValidasi: string;
}

export interface KemenporaDatasetItem extends RegistrasiDatasetPayload {
  idDataset: string;
  idDataUtama: string;
  step2Entitas: KemenporaEntity[];
  step3KamusData: KemenporaKamusElement[];
}

/**
 * Data JSON lengkap 30 Dataset MTN Kemenpora yang diekstrak langsung dari CSV B2, B3, dan B4.
 * Setiap dataset terhubung secara relasional melalui idDataset -> idData -> idElemen.
 */
export const kemenporaMtnDatasetsJson: Record<string, KemenporaDatasetItem> = ${JSON.stringify(fullMap, null, 2)};

export const relationalDatasetIds: string[] = Object.keys(kemenporaMtnDatasetsJson);

export interface RandomRelationalOptions {
  datasetId?: string;
  randomizeFields?: boolean;
  maxEntities?: number;
  maxElements?: number;
}

const VALID_TEMAS = [
  'Pendidikan dan Tenaga Kerja',
  'Kesehatan',
  'Pemberdayaan Masyarakat dan Desa',
  'Hukum dan HAM',
  'Ekonomi Terpadu',
  'Pariwisata dan Kebudayaan',
  'Tata Kelola Pemerintahan'
];

const VALID_JENIS_DATA = ['Data Induk', 'Data Agregat', 'Data Transaksional'];
const VALID_FREKUENSI = ['Harian', 'Mingguan', 'Bulanan', 'Triwulanan', 'Semesteran', 'Tahunan'];
const VALID_DAMPAK: ('rendah' | 'sedang' | 'tinggi')[] = ['rendah', 'sedang', 'tinggi'];

/**
 * Menghasilkan payload dataset relasional yang selaras ID Datanya (idDataset -> idData -> idElemen)
 */
export function generateRandomRelationalDatasetPayload(
  options: RandomRelationalOptions = {}
): KemenporaDatasetItem {
  // Pilih dataset relasional berdasarkan datasetId atau acak
  const dsId = options.datasetId && kemenporaMtnDatasetsJson[options.datasetId]
    ? options.datasetId
    : (options.datasetId ? 'DS-PORA-001' : relationalDatasetIds[Math.floor(Math.random() * relationalDatasetIds.length)]);

  const base = kemenporaMtnDatasetsJson[dsId] || kemenporaMtnDatasetsJson['DS-PORA-001'];
  const randomize = options.randomizeFields !== false;

  const randCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  const timestamp = Date.now().toString().slice(-4);
  const tag = \`\${randCode}-\${timestamp}\`;

  // 1. Step 1 (Informasi Dataset)
  const tema = randomize ? VALID_TEMAS[Math.floor(Math.random() * VALID_TEMAS.length)] : base.step1Informasi.tema;
  const jenisData = randomize ? VALID_JENIS_DATA[Math.floor(Math.random() * VALID_JENIS_DATA.length)] : base.step1Informasi.jenisData;
  const frekuensi = randomize ? VALID_FREKUENSI[Math.floor(Math.random() * VALID_FREKUENSI.length)] : base.step1Informasi.frekuensi;
  const dampakKerahasiaan = randomize ? VALID_DAMPAK[Math.floor(Math.random() * VALID_DAMPAK.length)] : base.step1Informasi.dampakKerahasiaan;
  const dampakIntegritas = 'tinggi';
  const dampakKetersediaan = randomize ? VALID_DAMPAK[Math.floor(Math.random() * VALID_DAMPAK.length)] : base.step1Informasi.dampakKetersediaan;

  const nama = randomize
    ? \`\${base.step1Informasi.nama} [\${tag}]\`
    : base.step1Informasi.nama;

  const deskripsi = randomize
    ? \`\${base.step1Informasi.deskripsi} (Klaster MTN \${dsId} Tahun \${new Date().getFullYear()})\`.slice(0, 255)
    : base.step1Informasi.deskripsi;

  const kontak = randomize
    ? \`pusdatin-\${tag.toLowerCase()}@kemenpora.go.id / (021) 5738151\`
    : base.step1Informasi.kontak;

  // 2. Step 2 (Entitas Data): Entitas induk (DT-PORA-xxx) wajib di posisi pertama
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

  // Set ID Data dari entitas terpilih
  const selectedEntityDataIds = new Set(selectedEntities.map(e => e.idData));

  // 3. Step 3 (Kamus Data): HANYA elemen yang idData-nya cocok dengan entitas terpilih di Step 2
  const candidateElements = base.step3KamusData.filter(el => selectedEntityDataIds.has(el.idData));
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
    idDataUtama: base.idDataUtama,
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
    step2Entitas: selectedEntities,
    step3KamusData
  };
}

/**
 * Mengambil payload registrasi dataset dari data JSON Kemenpora MTN
 * @param datasetId ID Dataset (contoh: 'DS-PORA-001', 'DS-PORA-002', dst). Default: 'DS-PORA-001'
 */
export function getKemenporaDatasetPayload(datasetId: string = 'DS-PORA-001'): KemenporaDatasetItem {
  const ds = kemenporaMtnDatasetsJson[datasetId] || kemenporaMtnDatasetsJson['DS-PORA-001'];
  return {
    ...ds,
    step1Informasi: { ...ds.step1Informasi },
    step2Entitas: ds.step2Entitas.map(e => ({ ...e })),
    step3KamusData: ds.step3KamusData.map(k => ({ ...k }))
  };
}

/**
 * Mengembalikan seluruh 30 dataset MTN yang tersedia
 */
export function getAllKemenporaDatasets(): Record<string, KemenporaDatasetItem> {
  return kemenporaMtnDatasetsJson;
}
`;

fs.writeFileSync('src/generators/kemenpora-mtn-data.ts', tsContent, 'utf-8');
console.log('Berhasil menulis src/generators/kemenpora-mtn-data.ts!');
