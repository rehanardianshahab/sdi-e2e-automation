import * as fs from 'fs';
import * as path from 'path';
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType
} from 'docx';

export interface WordStepEntry {
  stepNo: number;
  moduleCode: string;
  date: string;
  time: string;
  timestampIso?: string;
  actionType: string;
  selectorId: string;
  fieldLabel?: string;
  inputValue?: string;
  progressText: string;
  resultText: string;
  durationMs: number;
  status: string;
  screenshotPath?: string;
}

export interface WordModuleSummary {
  title: string;
  route: string;
  status: string;
  startTime: string;
  endTime: string;
  durationSec: string;
}

export interface WordReportData {
  runId?: string;
  baseUrl?: string;
  accountsSummary?: string;
  executionDate: string;
  executionTime: string;
  selectedSequence: string[];
  dataSource: string;
  moduleSummary: Record<string, WordModuleSummary>;
  steps: WordStepEntry[];
}

/**
 * Membaca dimensi gambar PNG dari header IHDR (bytes 16..24) agar rasio aspek
 * di dokumen Word tetap proporsional tanpa distorsi.
 */
function getPngDimensions(buffer: Buffer): { width: number; height: number } {
  const PNG_SIGNATURE = '89504e470d0a1a0a';
  if (buffer.length >= 24 && buffer.subarray(0, 8).toString('hex') === PNG_SIGNATURE) {
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    if (width > 0 && height > 0) {
      return { width, height };
    }
  }
  return { width: 1440, height: 900 };
}

function resolveScreenshotPath(rawPath?: string): string | undefined {
  if (!rawPath) return undefined;
  if (fs.existsSync(rawPath)) return rawPath;
  const fromCwd = path.resolve(process.cwd(), rawPath);
  if (fs.existsSync(fromCwd)) return fromCwd;
  return undefined;
}

function getStatusColor(status: string): string {
  if (status === 'SUCCESS') return '15803D';
  if (status === 'FAILED') return 'B91C1C';
  if (status === 'SKIPPED') return 'B45309';
  return '1D4ED8';
}

function getStatusBg(status: string): string {
  if (status === 'SUCCESS') return 'DCFCE7';
  if (status === 'FAILED') return 'FEE2E2';
  if (status === 'SKIPPED') return 'FEF3C7';
  return 'DBEAFE';
}

function makeCell(
  text: string,
  options: {
    bold?: boolean;
    color?: string;
    fill?: string;
    widthPct?: number;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    fontSize?: number;
  } = {}
): TableCell {
  return new TableCell({
    width: options.widthPct
      ? { size: options.widthPct, type: WidthType.PERCENTAGE }
      : undefined,
    shading: options.fill
      ? { type: ShadingType.CLEAR, color: 'auto', fill: options.fill }
      : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [
      new Paragraph({
        alignment: options.align ?? AlignmentType.LEFT,
        spacing: { before: 0, after: 0 },
        children: [
          new TextRun({
            text,
            bold: options.bold ?? false,
            color: options.color ?? '1E293B',
            size: options.fontSize ?? 19
          })
        ]
      })
    ]
  });
}

const TABLE_BORDERS = {
  top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  left: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
  insideHorizontal: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' },
  insideVertical: { style: BorderStyle.SINGLE, size: 4, color: 'E2E8F0' }
};

/**
 * Mengonversi data laporan StepLogger (.json / memori) menjadi file Word (.docx)
 * bergaya Step Recorder yang dikelompokkan per Case / Modul.
 */
export async function exportReportToWord(
  reportData: WordReportData,
  outputPath: string
): Promise<string> {
  const totalSteps = reportData.steps.length;
  const successSteps = reportData.steps.filter((s) => s.status === 'SUCCESS').length;
  const failedSteps = reportData.steps.filter((s) => s.status === 'FAILED').length;
  const capturedSteps = reportData.steps.filter((s) => resolveScreenshotPath(s.screenshotPath)).length;

  const children: Array<Paragraph | Table> = [];

  // ── Judul Dokumen ──────────────────────────────────────────────────────────
  children.push(
    new Paragraph({
      heading: HeadingLevel.TITLE,
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: 'Laporan Step Recorder & Evidence E2E Portal SDI',
          bold: true,
          color: '0F172A',
          size: 36
        })
      ]
    }),
    new Paragraph({
      spacing: { after: 220 },
      children: [
        new TextRun({
          text: `Dokumentasi langkah eksekusi otomatis beserta tangkapan layar (screen capture) per case.`,
          italics: true,
          color: '475569',
          size: 20
        })
      ]
    })
  );

  // ── Metadata Eksekusi ──────────────────────────────────────────────────────
  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      borders: TABLE_BORDERS,
      rows: [
        new TableRow({
          children: [
            makeCell('Tanggal Eksekusi', { bold: true, fill: 'F1F5F9', widthPct: 30 }),
            makeCell(`${reportData.executionDate} (${reportData.executionTime})`, { widthPct: 70 })
          ]
        }),
        ...(reportData.baseUrl
          ? [
              new TableRow({
                children: [
                  makeCell('Target URL', { bold: true, fill: 'F1F5F9', widthPct: 30 }),
                  makeCell(reportData.baseUrl, { widthPct: 70 })
                ]
              })
            ]
          : []),
        ...(reportData.accountsSummary
          ? [
              new TableRow({
                children: [
                  makeCell('Akun Pengujian', { bold: true, fill: 'F1F5F9', widthPct: 30 }),
                  makeCell(reportData.accountsSummary, { widthPct: 70 })
                ]
              })
            ]
          : []),
        new TableRow({
          children: [
            makeCell('Urutan Case / Modul', { bold: true, fill: 'F1F5F9', widthPct: 30 }),
            makeCell(reportData.selectedSequence.join(' -> ') || '-', { widthPct: 70 })
          ]
        }),
        new TableRow({
          children: [
            makeCell('Sumber Data Form', { bold: true, fill: 'F1F5F9', widthPct: 30 }),
            makeCell(reportData.dataSource || '-', { widthPct: 70 })
          ]
        }),
        new TableRow({
          children: [
            makeCell('Ringkasan Langkah', { bold: true, fill: 'F1F5F9', widthPct: 30 }),
            makeCell(
              `Total ${totalSteps} langkah (${successSteps} berhasil, ${failedSteps} gagal, ${capturedSteps} screenshot terekam)`,
              { widthPct: 70 }
            )
          ]
        })
      ]
    }),
    new Paragraph({ spacing: { after: 240 } })
  );

  // ── Bagian 1: Ringkasan Status per Case / Modul ────────────────────────────
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 120, after: 120 },
      children: [
        new TextRun({
          text: '1. Ringkasan Status Case / Modul',
          bold: true,
          color: '1E3A8A',
          size: 28
        })
      ]
    })
  );

  const summaryEntries = Object.entries(reportData.moduleSummary || {});
  if (summaryEntries.length > 0) {
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        borders: TABLE_BORDERS,
        rows: [
          new TableRow({
            tableHeader: true,
            children: [
              makeCell('Kode', { bold: true, fill: '1E3A8A', color: 'FFFFFF', widthPct: 10, align: AlignmentType.CENTER }),
              makeCell('Nama Case / Modul', { bold: true, fill: '1E3A8A', color: 'FFFFFF', widthPct: 34 }),
              makeCell('Route', { bold: true, fill: '1E3A8A', color: 'FFFFFF', widthPct: 24 }),
              makeCell('Durasi', { bold: true, fill: '1E3A8A', color: 'FFFFFF', widthPct: 14, align: AlignmentType.CENTER }),
              makeCell('Status', { bold: true, fill: '1E3A8A', color: 'FFFFFF', widthPct: 18, align: AlignmentType.CENTER })
            ]
          }),
          ...summaryEntries.map(
            ([code, m]) =>
              new TableRow({
                children: [
                  makeCell(code, { bold: true, align: AlignmentType.CENTER, widthPct: 10 }),
                  makeCell(m.title, { widthPct: 34 }),
                  makeCell(m.route || '-', { widthPct: 24 }),
                  makeCell(m.durationSec || '-', { align: AlignmentType.CENTER, widthPct: 14 }),
                  makeCell(m.status, {
                    bold: true,
                    color: getStatusColor(m.status),
                    fill: getStatusBg(m.status),
                    align: AlignmentType.CENTER,
                    widthPct: 18
                  })
                ]
              })
          )
        ]
      })
    );
  } else {
    children.push(
      new Paragraph({
        children: [new TextRun({ text: 'Tidak ada ringkasan modul.', italics: true, color: '64748B' })]
      })
    );
  }

  // ── Bagian 2: Rekaman Langkah per Case (Step Recorder) ─────────────────────
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 300, after: 120 },
      children: [
        new TextRun({
          text: '2. Rekaman Langkah per Case (Step Recorder)',
          bold: true,
          color: '1E3A8A',
          size: 28
        })
      ]
    })
  );

  // Kumpulkan urutan moduleCode dari selectedSequence + langkah yang tercatat
  const moduleOrder: string[] = [];
  for (const code of reportData.selectedSequence || []) {
    if (!moduleOrder.includes(code)) moduleOrder.push(code);
  }
  for (const s of reportData.steps) {
    if (!moduleOrder.includes(s.moduleCode)) moduleOrder.push(s.moduleCode);
  }

  for (let mIdx = 0; mIdx < moduleOrder.length; mIdx++) {
    const code = moduleOrder[mIdx];
    const modInfo = reportData.moduleSummary?.[code];
    const modSteps = reportData.steps.filter((s) => s.moduleCode === code);
    if (modSteps.length === 0 && !modInfo) continue;

    const caseTitle = modInfo ? `Case [${code}]: ${modInfo.title}` : `Case [${code}]`;
    const caseStatus = modInfo?.status || (modSteps.some((s) => s.status === 'FAILED') ? 'FAILED' : 'SUCCESS');

    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        pageBreakBefore: mIdx > 0,
        spacing: { before: 200, after: 80 },
        children: [
          new TextRun({
            text: caseTitle,
            bold: true,
            color: '0F172A',
            size: 25
          })
        ]
      }),
      new Paragraph({
        spacing: { after: 160 },
        children: [
          new TextRun({ text: `Status Case: `, bold: true, size: 19, color: '334155' }),
          new TextRun({ text: `${caseStatus}`, bold: true, size: 19, color: getStatusColor(caseStatus) }),
          new TextRun({
            text: `   |   Route: ${modInfo?.route || '-'}   |   Durasi: ${modInfo?.durationSec || '-'}   |   Jumlah Langkah: ${modSteps.length}`,
            size: 19,
            color: '475569'
          })
        ]
      })
    );

    if (modSteps.length === 0) {
      children.push(
        new Paragraph({
          spacing: { after: 160 },
          children: [new TextRun({ text: 'Tidak ada langkah yang tercatat pada case ini.', italics: true, color: '64748B' })]
        })
      );
      continue;
    }

    for (const step of modSteps) {
      let stepHeadingText = `Step #${step.stepNo} [${step.actionType}] — ${step.progressText}`;
      if (step.fieldLabel) {
        if (step.actionType === 'FILL_INPUT') {
          stepHeadingText = `Step #${step.stepNo} — Mengisi Field "${step.fieldLabel}"`;
        } else if (step.actionType === 'SELECT_OPTION') {
          stepHeadingText = `Step #${step.stepNo} — Memilih Opsi "${step.fieldLabel}"`;
        } else if (step.actionType === 'CLICK_BUTTON') {
          stepHeadingText = `Step #${step.stepNo} — Klik "${step.fieldLabel}"`;
        } else {
          stepHeadingText = `Step #${step.stepNo} [${step.actionType}] — ${step.fieldLabel}`;
        }
      }

      const metaRows: TableRow[] = [
        new TableRow({
          children: [
            makeCell('Waktu', { bold: true, fill: 'F8FAFC', widthPct: 16, fontSize: 18 }),
            makeCell(`${step.date} ${step.time}`, { widthPct: 34, fontSize: 18 }),
            makeCell('Status', { bold: true, fill: 'F8FAFC', widthPct: 14, fontSize: 18 }),
            makeCell(`${step.status} (${step.durationMs} ms)`, {
              bold: true,
              color: getStatusColor(step.status),
              fill: getStatusBg(step.status),
              widthPct: 36,
              fontSize: 18
            })
          ]
        }),
        new TableRow({
          children: [
            makeCell('Nama Label', { bold: true, fill: 'F8FAFC', widthPct: 16, fontSize: 18 }),
            makeCell(step.fieldLabel || step.progressText || '-', { bold: Boolean(step.fieldLabel), widthPct: 34, fontSize: 18 }),
            makeCell('Nilai / Input', { bold: true, fill: 'F8FAFC', widthPct: 14, fontSize: 18 }),
            makeCell(step.inputValue || '-', { widthPct: 36, fontSize: 18 })
          ]
        }),
        new TableRow({
          children: [
            makeCell('Selector ID', { bold: true, fill: 'F8FAFC', widthPct: 16, fontSize: 18 }),
            makeCell(step.selectorId || '-', { widthPct: 34, fontSize: 18 }),
            makeCell('Hasil', { bold: true, fill: 'F8FAFC', widthPct: 14, fontSize: 18 }),
            makeCell(step.resultText || '-', { widthPct: 36, fontSize: 18 })
          ]
        })
      ];

      children.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 160, after: 60 },
          children: [
            new TextRun({
              text: stepHeadingText,
              bold: true,
              color: '1E293B',
              size: 21
            })
          ]
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          borders: TABLE_BORDERS,
          rows: metaRows
        })
      );

      const resolvedImg = resolveScreenshotPath(step.screenshotPath);
      if (resolvedImg) {
        const imgBuffer = fs.readFileSync(resolvedImg);
        const { width, height } = getPngDimensions(imgBuffer);
        const targetWidth = 580;
        const targetHeight = Math.max(120, Math.round((height / width) * targetWidth));

        children.push(
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 180 },
            children: [
              new ImageRun({
                type: 'png',
                data: imgBuffer,
                transformation: {
                  width: targetWidth,
                  height: targetHeight
                }
              })
            ]
          })
        );
      } else {
        children.push(
          new Paragraph({
            spacing: { before: 60, after: 140 },
            children: [
              new TextRun({
                text: '[Screenshot tidak tersedia untuk langkah ini]',
                italics: true,
                color: '94A3B8',
                size: 18
              })
            ]
          })
        );
      }
    }
  }

  const doc = new Document({
    creator: 'SDI E2E Automation Step Recorder',
    title: 'Laporan Step Recorder & Evidence E2E Portal SDI',
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 900,
              right: 900,
              bottom: 900,
              left: 900
            }
          }
        },
        children
      }
    ]
  });

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputPath, buffer);
  return outputPath;
}

/**
 * Menemukan file REPORT_E2E_*.json terbaru di folder reports/ jika tidak ada argumen.
 */
function findLatestReportJson(): string | undefined {
  const reportsDir = path.join(process.cwd(), 'reports');
  if (!fs.existsSync(reportsDir)) return undefined;
  const files = fs
    .readdirSync(reportsDir)
    .filter((f) => f.startsWith('REPORT_E2E_') && f.endsWith('.json'))
    .map((f) => ({
      fullPath: path.join(reportsDir, f),
      mtime: fs.statSync(path.join(reportsDir, f)).mtimeMs
    }))
    .sort((a, b) => b.mtime - a.mtime);
  return files[0]?.fullPath;
}

// CLI entry point: npx tsx src/utils/word-report-exporter.ts [path/to/REPORT_E2E.json]
const isMain = process.argv[1]?.includes('word-report-exporter');
if (isMain) {
  (async () => {
    const inputArg = process.argv[2];
    const jsonPath = inputArg ? path.resolve(process.cwd(), inputArg) : findLatestReportJson();
    if (!jsonPath || !fs.existsSync(jsonPath)) {
      console.error('❌ File JSON laporan tidak ditemukan. Jalankan automasi terlebih dahulu atau berikan path JSON.');
      process.exit(1);
    }

    const raw = fs.readFileSync(jsonPath, 'utf-8');
    const data = JSON.parse(raw) as WordReportData;
    const docxPath = jsonPath.replace(/\.json$/i, '.docx');
    await exportReportToWord(data, docxPath);
    console.log(`✅ Dokumen Word berhasil dibuat: ${docxPath}`);
  })().catch((err) => {
    console.error('❌ Gagal mengekspor laporan ke Word:', err);
    process.exit(1);
  });
}
