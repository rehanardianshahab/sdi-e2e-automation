import * as fs from 'fs';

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

const b2Raw = fs.readFileSync('c:/Users/Rehan Ardian/Downloads/3) KEMENPORA_Kertas Kerja Perencanaan dan Registrasi Daftar Data MTN - B2. RegDataset .csv', 'utf-8');
const b3Raw = fs.readFileSync('c:/Users/Rehan Ardian/Downloads/3) KEMENPORA_Kertas Kerja Perencanaan dan Registrasi Daftar Data MTN - B3. RegEntitasData.csv', 'utf-8');
const b4Raw = fs.readFileSync('c:/Users/Rehan Ardian/Downloads/3) KEMENPORA_Kertas Kerja Perencanaan dan Registrasi Daftar Data MTN - B4. RegKamusData.csv', 'utf-8');

// Parse B2
const b2Lines = b2Raw.split(/\r?\n/).filter(l => l.trim().length > 0);
console.log('B2 Total Lines:', b2Lines.length);
const b2HeaderIdx = b2Lines.findIndex(l => l.includes('ID Dataset'));
const b2Headers = parseCSVLine(b2Lines[b2HeaderIdx]);
console.log('B2 Headers:', b2Headers);

const datasets = [];
for (let i = b2HeaderIdx + 1; i < b2Lines.length; i++) {
  const cols = parseCSVLine(b2Lines[i]);
  if (cols[0] && cols[0].startsWith('DS-')) {
    datasets.push({
      idDataset: cols[0],
      idAplikasi: cols[1],
      namaDataset: cols[2],
      deskripsi: cols[3],
      frekuensi: cols[4],
      risiko: cols[5],
      format: cols[6]
    });
  }
}
console.log('B2 Datasets found:', datasets.length);
console.log('Sample B2:', datasets[0]);

// Parse B3
const b3Lines = b3Raw.split(/\r?\n/).filter(l => l.trim().length > 0);
const b3HeaderIdx = b3Lines.findIndex(l => l.includes('ID Data'));
const b3Headers = parseCSVLine(b3Lines[b3HeaderIdx]);
console.log('B3 Headers:', b3Headers);

const entitasList = [];
for (let i = b3HeaderIdx + 1; i < b3Lines.length; i++) {
  const cols = parseCSVLine(b3Lines[i]);
  if (cols[0] && cols[0].startsWith('DT-')) {
    entitasList.push({
      idData: cols[0],
      idDataset: cols[1],
      namaEntitas: cols[2],
      definisi: cols[3],
      produsen: cols[4],
      relasi: cols[5]
    });
  }
}
console.log('B3 Entitas found:', entitasList.length);
console.log('Sample B3:', entitasList.slice(0, 3));

// Parse B4
const b4Lines = b4Raw.split(/\r?\n/).filter(l => l.trim().length > 0);
const b4HeaderIdx = b4Lines.findIndex(l => l.includes('ID Elemen'));
const b4Headers = parseCSVLine(b4Lines[b4HeaderIdx]);
console.log('B4 Headers:', b4Headers);

const kamusList = [];
let currentIdData = '';
for (let i = b4HeaderIdx + 1; i < b4Lines.length; i++) {
  const cols = parseCSVLine(b4Lines[i]);
  if (cols[0] && cols[0].startsWith('DE-')) {
    if (cols[1] && cols[1].startsWith('DT-')) {
      currentIdData = cols[1];
    }
    kamusList.push({
      idElemen: cols[0],
      idData: currentIdData,
      namaElemen: cols[2],
      alias: cols[3] || cols[2],
      definisi: cols[4],
      satuan: cols[5] || '-',
      tipeData: cols[6],
      formatPanjang: cols[7],
      idStandar: cols[8],
      sifatKewajiban: cols[9]
    });
  }
}
console.log('B4 Kamus found:', kamusList.length);
console.log('Sample B4:', kamusList.slice(0, 3));

// Mapping relasi Dataset -> Entitas -> Kamus Data
const datasetRelationalMap: Record<string, any> = {};
for (const ds of datasets) {
  const entitasForDs = entitasList.filter(e => e.idDataset === ds.idDataset);
  datasetRelationalMap[ds.idDataset] = {
    ...ds,
    entitas: entitasForDs.map(ent => {
      const kamusForEnt = kamusList.filter(k => k.idData === ent.idData);
      return {
        ...ent,
        kamusData: kamusForEnt
      };
    })
  };
}

fs.writeFileSync('reports/csv-relational-map-summary.json', JSON.stringify(datasetRelationalMap, null, 2));
console.log('Berhasil memetakan relasi Dataset -> Entitas -> Kamus Data ke reports/csv-relational-map-summary.json');

