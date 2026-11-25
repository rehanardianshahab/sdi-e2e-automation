import * as fs from 'fs';
import * as path from 'path';

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCSV(content: string): string[][] {
  const rows: string[][] = [];
  let currentLine = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
      currentLine += ch;
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && content[i + 1] === '\n') {
        i++;
      }
      if (currentLine.trim().length > 0) {
        rows.push(parseCSVLine(currentLine));
      }
      currentLine = '';
    } else {
      currentLine += ch;
    }
  }
  if (currentLine.trim().length > 0) {
    rows.push(parseCSVLine(currentLine));
  }
  return rows;
}

const b2File = path.resolve('3) KEMENPORA_Kertas Kerja Perencanaan dan Registrasi Daftar Data MTN - B2. RegDataset .csv');
const b3File = path.resolve('3) KEMENPORA_Kertas Kerja Perencanaan dan Registrasi Daftar Data MTN - B3. RegEntitasData.csv');
const b4File = path.resolve('3) KEMENPORA_Kertas Kerja Perencanaan dan Registrasi Daftar Data MTN - B4. RegKamusData.csv');

const b2Rows = parseCSV(fs.readFileSync(b2File, 'utf-8'));
const b3Rows = parseCSV(fs.readFileSync(b3File, 'utf-8'));
const b4Rows = parseCSV(fs.readFileSync(b4File, 'utf-8'));

console.log('B2 parsed rows:', b2Rows.length);
console.log('B3 parsed rows:', b3Rows.length);
console.log('B4 parsed rows:', b4Rows.length);

// 1. Parsing B2 Datasets
const b2HeaderIdx = b2Rows.findIndex(r => r[0] === 'ID Dataset');
const b2Data = b2Rows.slice(b2HeaderIdx + 1).filter(r => r[0] && r[0].startsWith('DS-'));
console.log('Datasets count:', b2Data.length);

// 2. Parsing B3 Entitas
const b3HeaderIdx = b3Rows.findIndex(r => r[0] === 'ID Data');
const b3Data = b3Rows.slice(b3HeaderIdx + 1);

interface RawEntity {
  idData: string;
  idDataset: string;
  namaEntitas: string;
  definisi: string;
  produsen: string;
  relasi: string[];
}

const entities: RawEntity[] = [];
for (let i = 0; i < b3Data.length; i++) {
  const row = b3Data[i];
  const idDataset = row[1];
  if (!idDataset || !idDataset.startsWith('DS-')) continue;
  
  // Jika ID Data kosong, buat ID Data konsisten sesuai nomor dataset (misal DS-PORA-003 -> DT-PORA-003)
  const numPart = idDataset.split('-')[2];
  const idData = row[0] && row[0].startsWith('DT-') ? row[0] : `DT-PORA-${numPart}`;
  const namaEntitas = row[2];
  const definisi = row[3];
  const produsen = row[4];
  const relasiRaw = row[5] || '';
  const relasi = relasiRaw.split(/\r?\n/).map(s => s.trim()).filter(s => s.length > 0);

  entities.push({
    idData,
    idDataset,
    namaEntitas,
    definisi,
    produsen,
    relasi
  });
}
console.log('Entities count:', entities.length);

// 3. Parsing B4 Kamus Data
const b4HeaderIdx = b4Rows.findIndex(r => r[0] === 'ID Elemen');
const b4Data = b4Rows.slice(b4HeaderIdx + 1);

interface RawKamus {
  idElemen: string;
  idData: string;
  namaElemen: string;
  alias: string;
  definisi: string;
  satuan: string;
  tipeData: string;
  formatPanjang: string;
  idStandar: string;
  sifatKewajiban: 'Mandatory' | 'Optional';
}

const kamusList: RawKamus[] = [];
let activeIdData = 'DT-PORA-001';

for (let i = 0; i < b4Data.length; i++) {
  const row = b4Data[i];
  const idElemen = row[0];
  if (!idElemen || !idElemen.startsWith('DE-')) continue;

  if (row[1] && row[1].startsWith('DT-')) {
    activeIdData = row[1].trim();
  }

  const namaElemen = row[2] || '';
  const alias = row[3] || row[2] || '';
  const definisi = row[4] || '';
  const satuan = row[5] || '-';
  const tipeData = (row[6] || 'varchar').toLowerCase();
  const formatPanjang = row[7] || 'VARCHAR(255)';
  const idStandar = row[8] || '-';
  const sifatKewajiban = (row[9] && row[9].toLowerCase().includes('mandatory')) ? 'Mandatory' : 'Optional';

  kamusList.push({
    idElemen,
    idData: activeIdData,
    namaElemen,
    alias,
    definisi,
    satuan,
    tipeData,
    formatPanjang,
    idStandar,
    sifatKewajiban
  });
}
console.log('Kamus data count:', kamusList.length);

// Entity lookup
const entityByIdData = new Map<string, RawEntity>();
const entityByName = new Map<string, RawEntity>();
for (const ent of entities) {
  entityByIdData.set(ent.idData, ent);
  entityByName.set(ent.namaEntitas, ent);
}

// Map B4 elemen ke namaEntitas berdasarkan idData
console.log('\nDistribusi kamus data per ID Data:');
const kamusByEntityId = new Map<string, RawKamus[]>();
for (const k of kamusList) {
  if (!kamusByEntityId.has(k.idData)) {
    kamusByEntityId.set(k.idData, []);
  }
  kamusByEntityId.get(k.idData)!.push(k);
}
for (const [idData, list] of kamusByEntityId.entries()) {
  const ent = entityByIdData.get(idData);
  console.log(`  ${idData} (${ent ? ent.namaEntitas : 'UNKNOWN'}): ${list.length} elemen`);
}

// Tulis mapping lengkap ke JSON
const fullMap: Record<string, any> = {};
for (const dsRow of b2Data) {
  const idDataset = dsRow[0];
  const namaDataset = dsRow[2];
  const deskripsi = dsRow[3];
  const frekuensi = dsRow[4] || 'Tahunan';
  const risiko = dsRow[5] || 'Terbatas';
  const format = dsRow[6] || 'JSON';

  // Entitas utama dataset ini
  const primaryEntity = entities.find(e => e.idDataset === idDataset);
  if (!primaryEntity) continue;

  // Daftar entitas terelasi
  const allRelatedEntities: RawEntity[] = [primaryEntity];
  for (const relName of primaryEntity.relasi) {
    const relEnt = entityByName.get(relName);
    if (relEnt && !allRelatedEntities.some(e => e.idData === relEnt.idData)) {
      allRelatedEntities.push(relEnt);
    }
  }

  // Kumpulkan seluruh kamus data dari entitas-entitas ini
  const datasetKamusElements: any[] = [];
  for (const ent of allRelatedEntities) {
    const elems = kamusByEntityId.get(ent.idData) || [];
    for (let idx = 0; idx < elems.length; idx++) {
      const el = elems[idx];
      datasetKamusElements.push({
        idElemen: el.idElemen,
        idData: ent.idData,
        idDataset: idDataset,
        namaEntitas: ent.namaEntitas,
        namaElemen: el.namaElemen,
        alias: el.alias,
        definisi: el.definisi,
        satuan: el.satuan,
        tipeData: el.tipeData,
        formatPanjang: el.formatPanjang,
        sifatKewajiban: el.sifatKewajiban,
        isPrimaryKey: idx === 0 && ent.idData === primaryEntity.idData,
        idStandar: el.idStandar,
        aturanValidasi: el.sifatKewajiban === 'Mandatory' ? 'Wajib diisi' : 'Opsional'
      });
    }
  }

  // Jika entitas belum memiliki kamus data di B4, generate kamus data primer yang valid
  if (datasetKamusElements.length === 0) {
    datasetKamusElements.push({
      idElemen: `DE-${idDataset.replace('DS-', '')}-001`,
      idData: primaryEntity.idData,
      idDataset: idDataset,
      namaEntitas: primaryEntity.namaEntitas,
      namaElemen: `id_${primaryEntity.namaEntitas}`,
      alias: `id_${primaryEntity.namaEntitas}`,
      definisi: `ID unik data ${primaryEntity.namaEntitas}`,
      satuan: '-',
      tipeData: 'varchar',
      formatPanjang: '50',
      sifatKewajiban: 'Optional',
      isPrimaryKey: true,
      idStandar: '-',
      aturanValidasi: 'Wajib diisi sebagai primary key'
    });
  }

  fullMap[idDataset] = {
    idDataset,
    idDataUtama: primaryEntity.idData,
    step1Informasi: {
      nama: namaDataset,
      deskripsi: deskripsi.slice(0, 255),
      tema: 'Pendidikan dan Tenaga Kerja',
      jenisData: 'Data Induk',
      klasifikasiRisiko: risiko,
      frekuensi: frekuensi,
      formatData: [format],
      dampakKerahasiaan: 'sedang',
      dampakIntegritas: 'tinggi',
      dampakKetersediaan: 'sedang',
      lisensi: 'Creative Commons Attribution',
      versi: 'Permenpora Nomor 5 Tahun 2023',
      standar: 'Standar Data Statistik Nasional',
      kodeReferensi: 'Kode Wilayah Administrasi Pemerintahan (Kemendagri)',
      tujuanPemanfaatan: `Pengelolaan dan integrasi data ${namaDataset} Kemenpora`,
      kontak: 'pusdatin@kemenpora.go.id / (021) 5738151'
    },
    step2Entitas: allRelatedEntities.map(e => ({
      idData: e.idData,
      idDataset: e.idDataset,
      namaEntitas: e.namaEntitas,
      definisi: e.definisi.slice(0, 255)
    })),
    step3KamusData: datasetKamusElements
  };
}

fs.writeFileSync('reports/full-relational-mtn-map.json', JSON.stringify(fullMap, null, 2));
console.log('Mapping selesai, tersimpan di reports/full-relational-mtn-map.json');

