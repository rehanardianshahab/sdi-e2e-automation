import * as fs from 'fs';
import * as path from 'path';
import { Locator, Page } from 'playwright';
import { exportReportToWord } from './word-report-exporter.js';

export type ModuleCode = 'AUTH' | 'A' | 'B' | 'C' | 'D' | 'E';

export interface StepLogEntry {
  stepNo: number;
  moduleCode: ModuleCode;
  date: string;
  time: string;
  timestampIso: string;
  actionType:
    | 'NAVIGATE'
    | 'FILL_INPUT'
    | 'SELECT_OPTION'
    | 'CLICK_BUTTON'
    | 'UPLOAD_FILE'
    | 'VERIFY';
  selectorId: string;
  fieldLabel?: string;
  inputValue?: string;
  progressText: string;
  resultText: string;
  durationMs: number;
  status: 'RUNNING' | 'SUCCESS' | 'FAILED' | 'SKIPPED';
  screenshotPath?: string;
}

export class StepLogger {
  private logs: StepLogEntry[] = [];
  private moduleSummary: Record<
    string,
    {
      title: string;
      route: string;
      status: string;
      startTime: string;
      endTime: string;
      durationSec: string;
      startEpoch: number;
    }
  > = {};
  private startTime: Date;
  private selectedSequence: ModuleCode[];
  private dataSource: string;
  private runId: string;
  private screenshotsDir: string;
  private activePage?: Page;

  constructor(selectedSequence: ModuleCode[], dataSource: string) {
    this.startTime = new Date();
    this.selectedSequence = selectedSequence;
    this.dataSource = dataSource;
    const { date, time } = this.getFormattedDateTime();
    const safeTime = time.slice(0, 8).replace(/:/g, '-');
    this.runId = `${date}_${safeTime}`;
    this.screenshotsDir = path.join(process.cwd(), 'reports', 'screenshots', this.runId);
  }

  setPage(page: Page) {
    this.activePage = page;
  }

  getPage(): Page | undefined {
    return this.activePage;
  }

  getScreenshotsDir(): string {
    return this.screenshotsDir;
  }

  getLogs(): StepLogEntry[] {
    return this.logs;
  }

  getModuleSummary() {
    return this.moduleSummary;
  }

  private async extractDomLabel(loc: Locator): Promise<string | undefined> {
    try {
      const label = await loc.evaluate((el) => {
        const clean = (s?: string | null) =>
          (s || '')
            .replace(/\s*\*\s*$/, '')
            .replace(/\s+/g, ' ')
            .trim();

        const htmlEl = el as HTMLElement;
        const tag = htmlEl.tagName.toLowerCase();

        // 1. <label for="id">
        if (htmlEl.id) {
          const forLabel = document.querySelector(`label[for="${CSS.escape(htmlEl.id)}"]`);
          const txt = clean(forLabel?.textContent);
          if (txt) return txt;
        }

        // 2. <label> pembungkus langsung
        const closestLabel = htmlEl.closest('label');
        if (closestLabel) {
          const txt = clean(closestLabel.textContent);
          if (txt) return txt;
        }

        // 3. aria-labelledby / aria-label
        const labelledBy = htmlEl.getAttribute('aria-labelledby');
        if (labelledBy) {
          const ref = document.getElementById(labelledBy);
          const txt = clean(ref?.textContent);
          if (txt) return txt;
        }
        const ariaLabel = clean(htmlEl.getAttribute('aria-label'));
        if (ariaLabel) return ariaLabel;

        // 4. Untuk button / link, pakai teks tombol atau title
        if (tag === 'button' || tag === 'a' || htmlEl.getAttribute('role') === 'button') {
          const btnText = clean(htmlEl.innerText || htmlEl.textContent || htmlEl.getAttribute('title'));
          if (btnText) return btnText;
        }

        // 5. Cari label di parent wrapper (pola Tailwind/Shadcn/React)
        let parent: HTMLElement | null = htmlEl.parentElement;
        for (let depth = 0; depth < 3 && parent; depth++) {
          const labelEl = parent.querySelector('label, [class*="label"], legend');
          if (labelEl && !labelEl.contains(htmlEl)) {
            const txt = clean(labelEl.textContent);
            if (txt && txt.length <= 120) return txt;
          }
          parent = parent.parentElement;
        }

        // 6. Fallback placeholder / title / name
        return (
          clean(htmlEl.getAttribute('placeholder')) ||
          clean(htmlEl.getAttribute('title')) ||
          clean(htmlEl.getAttribute('name')) ||
          undefined
        );
      });
      return label || undefined;
    } catch {
      return undefined;
    }
  }

  private getFormattedDateTime() {
    const now = new Date();
    const date = now.toLocaleDateString('sv-SE', { timeZone: 'Asia/Jakarta' });
    const time =
      now
        .toLocaleTimeString('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
        .replace(/\./g, ':') +
      '.' +
      String(now.getMilliseconds()).padStart(3, '0') +
      ' WIB';
    return { date, time, iso: now.toISOString(), ms: now.getTime() };
  }

  startModule(code: ModuleCode, title: string, route = '-') {
    const { date, time, ms } = this.getFormattedDateTime();
    this.moduleSummary[code] = {
      title,
      route,
      status: 'RUNNING',
      startTime: `${date} ${time}`,
      endTime: '-',
      durationSec: '0.00 s',
      startEpoch: ms
    };

    console.log('\n┌──────────────────────────────────────────────────────────────────────────────────────┐');
    console.log(`│  ▶️  MODUL [${code}] : ${title.padEnd(68)}│`);
    console.log(`│  🕒 Waktu Mulai: ${`${date} ${time}`.padEnd(32)} 🌐 Route: ${route.padEnd(24)}│`);
    console.log('├──────┬──────────────┬────────────────────────────────────────┬──────────┬────────────┤');
    console.log('│ Step │ Jam (WIB)    │ Selector ID & Progres Aksi             │ Durasi   │ Status     │');
    console.log('├──────┼──────────────┼────────────────────────────────────────┼──────────┼────────────┤');
  }

  completeModule(code: ModuleCode, status: 'SUCCESS' | 'FAILED', errorMsg?: string) {
    const { date, time, ms } = this.getFormattedDateTime();
    const mod = this.moduleSummary[code];
    let durStr = '0.00 s';
    if (mod) {
      mod.status = status;
      mod.endTime = `${date} ${time}`;
      durStr = `${((ms - mod.startEpoch) / 1000).toFixed(2)} s`;
      mod.durationSec = durStr;
    }
    const badge = status === 'SUCCESS' ? '✅ SUCCESS' : '❌ FAILED ';
    console.log('├──────┴──────────────┴────────────────────────────────────────┴──────────┴────────────┤');
    console.log(
      `│  🏁 SELESAI MODUL [${code}]  •  Total Durasi: ${durStr.padEnd(10)} •  Status Akhir: ${badge.padEnd(16)}│`
    );
    if (errorMsg) {
      console.log(`│  ⚠️  Detail Error : ${errorMsg.slice(0, 65).padEnd(65)}│`);
    }
    console.log('└──────────────────────────────────────────────────────────────────────────────────────┘');
  }

  logProgress(
    moduleCode: ModuleCode,
    actionType: StepLogEntry['actionType'],
    selectorId: string,
    progressText: string,
    meta?: { fieldLabel?: string; inputValue?: string }
  ): number {
    const { date, time, iso } = this.getFormattedDateTime();
    const stepNo = this.logs.length + 1;
    this.logs.push({
      stepNo,
      moduleCode,
      date,
      time,
      timestampIso: iso,
      actionType,
      selectorId,
      fieldLabel: meta?.fieldLabel,
      inputValue: meta?.inputValue,
      progressText,
      resultText: '-',
      durationMs: Date.now(),
      status: 'RUNNING'
    });

    const stepStr = `#${String(stepNo).padStart(2, '0')}`.padEnd(4);
    const shortTime = time.slice(0, 12).padEnd(12);
    const shortSelector = selectorId.slice(0, 35).padEnd(35);
    console.log(`│ ${stepStr} │ ${shortTime} │ ⏳ ${shortSelector} │   ...    │ [RUNNING]  │`);
    console.log(`│      │              │    ├─ Aksi  : ${progressText.slice(0, 49).padEnd(49)}│`);
    return stepNo - 1;
  }

  markSuccess(index: number, resultText: string) {
    const entry = this.logs[index];
    if (!entry) return;
    const { date, time } = this.getFormattedDateTime();
    entry.durationMs = Date.now() - entry.durationMs;
    entry.status = 'SUCCESS';
    entry.resultText = resultText;

    const shortTime = time.slice(0, 12).padEnd(12);
    const durStr = `${entry.durationMs} ms`.padStart(8);
    console.log(
      `│      │ ${shortTime} │    ╰─ Hasil : ${resultText.slice(0, 24).padEnd(24)} │ ${durStr} │ ✔ SUCCESS  │`
    );
  }

  /**
   * Mengambil screen capture viewport untuk langkah tertentu, dengan highlight
   * kotak merah di sekitar elemen target (ala Windows Steps Recorder).
   */
  async captureStep(
    page: Page | undefined,
    stepIndex: number,
    target?: string | Locator
  ): Promise<string | undefined> {
    const entry = this.logs[stepIndex];
    const targetPage = page || this.activePage;
    if (!entry || !targetPage || targetPage.isClosed()) return undefined;

    fs.mkdirSync(this.screenshotsDir, { recursive: true });
    const fileName = `step-${String(entry.stepNo).padStart(3, '0')}-${entry.moduleCode}.png`;
    const screenshotPath = path.join(this.screenshotsDir, fileName);

    let highlightedLocator: Locator | undefined;
    try {
      if (target) {
        const loc = typeof target === 'string' ? targetPage.locator(target).first() : target;
        const isVisible = await loc.isVisible({ timeout: 400 }).catch(() => false);
        if (isVisible) {
          const detectedLabel = await this.extractDomLabel(loc);
          if (detectedLabel && detectedLabel.length <= 100) {
            if (!entry.fieldLabel || entry.actionType === 'FILL_INPUT' || entry.actionType === 'SELECT_OPTION') {
              entry.fieldLabel = detectedLabel;
            }
          }
          highlightedLocator = loc;
          await loc
            .evaluate((el) => {
              const htmlEl = el as HTMLElement;
              htmlEl.dataset.sdiPrevOutline = htmlEl.style.outline || '';
              htmlEl.dataset.sdiPrevOutlineOffset = htmlEl.style.outlineOffset || '';
              htmlEl.dataset.sdiPrevBoxShadow = htmlEl.style.boxShadow || '';
              htmlEl.style.outline = '3px solid #EF4444';
              htmlEl.style.outlineOffset = '2px';
              htmlEl.style.boxShadow = '0 0 0 4px rgba(239, 68, 68, 0.28)';
            })
            .catch(() => {
              highlightedLocator = undefined;
            });
        }
      }

      await targetPage.screenshot({ path: screenshotPath, fullPage: false }).catch(() => {});
      if (fs.existsSync(screenshotPath)) {
        entry.screenshotPath = screenshotPath;
        return screenshotPath;
      }
    } finally {
      if (highlightedLocator) {
        await highlightedLocator
          .evaluate((el) => {
            const htmlEl = el as HTMLElement;
            htmlEl.style.outline = htmlEl.dataset.sdiPrevOutline ?? '';
            htmlEl.style.outlineOffset = htmlEl.dataset.sdiPrevOutlineOffset ?? '';
            htmlEl.style.boxShadow = htmlEl.dataset.sdiPrevBoxShadow ?? '';
            delete htmlEl.dataset.sdiPrevOutline;
            delete htmlEl.dataset.sdiPrevOutlineOffset;
            delete htmlEl.dataset.sdiPrevBoxShadow;
          })
          .catch(() => {});
      }
    }
    return undefined;
  }

  async markSuccessWithCapture(
    page: Page | undefined,
    index: number,
    resultText: string,
    target?: string | Locator
  ) {
    this.markSuccess(index, resultText);
    await this.captureStep(page, index, target);
  }

  async failStep(page: Page, moduleCode: ModuleCode, selectorId: string, errorMessage: string) {
    const { date, time, iso } = this.getFormattedDateTime();
    const stepNo = this.logs.length + 1;
    const screenshotName = `step-${String(stepNo).padStart(3, '0')}-${moduleCode}-ERROR.png`;
    const screenshotPath = path.join(this.screenshotsDir, screenshotName);
    fs.mkdirSync(this.screenshotsDir, { recursive: true });
    await page.screenshot({ path: screenshotPath, fullPage: false }).catch(() => {});

    this.logs.push({
      stepNo,
      moduleCode,
      date,
      time,
      timestampIso: iso,
      actionType: 'VERIFY',
      selectorId,
      progressText: 'Terjadi kegagalan pada langkah eksekusi',
      resultText: errorMessage,
      durationMs: 0,
      status: 'FAILED',
      screenshotPath: fs.existsSync(screenshotPath) ? screenshotPath : undefined
    });

    const shortTime = time.slice(0, 12).padEnd(12);
    console.error(
      `│  !!  │ ${shortTime} │    ╰─ ERROR : ${errorMessage.slice(0, 24).padEnd(24)} │     0 ms │ ✖ FAILED   │`
    );
  }

  printTerminalSummary() {
    const { date, time } = this.getFormattedDateTime();
    const totalSec = ((Date.now() - this.startTime.getTime()) / 1000).toFixed(2);
    const totalSteps = this.logs.length;
    const successSteps = this.logs.filter((l) => l.status === 'SUCCESS').length;
    const failedSteps = this.logs.filter((l) => l.status === 'FAILED').length;

    console.log('\n╔══════════════════════════════════════════════════════════════════════════════════════╗');
    console.log('║  📊  RINGKASAN AKHIR EKSEKUSI AUTOMASI E2E PORTAL SDI                                ║');
    console.log('╠══════════════════════════════════════════════════════════════════════════════════════╣');
    console.log(`║  📅  Tanggal & Jam Selesai : ${`${date}  ${time}`.padEnd(56)}║`);
    console.log(`║  🔀  Urutan Alur Dieksekusi: ${this.selectedSequence.join(' ➔ ').padEnd(56)}║`);
    console.log(
      `║  ⏱️   Total Durasi          : ${`${totalSec} detik (${successSteps}/${totalSteps} step berhasil, ${failedSteps} gagal)`.padEnd(56)}║`
    );
    console.log('╠══════╦═══════════════════════════════════════════════╦══════════════╦════════════════╣');
    console.log('║ Kode ║ Nama Modul                                    ║ Durasi       ║ Status Akhir   ║');
    console.log('╠══════╬═══════════════════════════════════════════════╬══════════════╬════════════════╣');
    Object.entries(this.moduleSummary).forEach(([code, m]) => {
      const badge = m.status === 'SUCCESS' ? '✅ SUCCESS' : '❌ FAILED ';
      console.log(
        `║  ${code}   ║ ${m.title.slice(0, 45).padEnd(45)} ║ ${m.durationSec.padEnd(12)} ║ ${badge.padEnd(14)} ║`
      );
    });
    console.log('╚══════╩═══════════════════════════════════════════════╩══════════════╩════════════════╝\n');
  }

  hasFailures(): boolean {
    return this.logs.some((l) => l.status === 'FAILED');
  }

  async saveReports(): Promise<{ markdownPath: string; jsonPath: string; docxPath: string }> {
    const reportsDir = path.join(process.cwd(), 'reports');
    fs.mkdirSync(reportsDir, { recursive: true });

    const { date, time } = this.getFormattedDateTime();
    const baseFileName = `REPORT_E2E_${this.runId}`;
    const markdownPath = path.join(reportsDir, `${baseFileName}.md`);
    const jsonPath = path.join(reportsDir, `${baseFileName}.json`);
    const docxPath = path.join(reportsDir, `${baseFileName}.docx`);

    const reportData = {
      runId: this.runId,
      executionDate: date,
      executionTime: time,
      selectedSequence: this.selectedSequence,
      dataSource: this.dataSource,
      moduleSummary: this.moduleSummary,
      steps: this.logs
    };

    fs.writeFileSync(jsonPath, JSON.stringify(reportData, null, 2), 'utf-8');

    const mdLines: string[] = [
      `# Laporan Eksekusi Automasi E2E Portal SDI`,
      ``,
      `- **Tanggal Eksekusi**: ${date}`,
      `- **Waktu Selesai**: ${time}`,
      `- **Urutan Modul Dijalankan**: \`${this.selectedSequence.join(' -> ')}\``,
      `- **Sumber Data Form**: ${this.dataSource}`,
      ``,
      `## 1. Ringkasan Status Modul`,
      `| Kode | Nama Modul | Waktu Mulai | Waktu Selesai | Durasi | Status |`,
      `| :-: | :--- | :--- | :--- | :-: | :-: |`,
      ...Object.entries(this.moduleSummary).map(
        ([code, m]) =>
          `| **${code}** | ${m.title} | ${m.startTime} | ${m.endTime} | ${m.durationSec} | **${m.status}** |`
      ),
      ``,
      `## 2. Log Step-by-Step Pengisian Form (Berdasarkan Selector ID)`,
      `| No | Tanggal & Jam | Modul | Selector ID | Progres Aksi & Hasil Transisi | Durasi | Status |`,
      `| :-: | :--- | :-: | :--- | :--- | :-: | :-: |`,
      ...this.logs.map((l) => {
        const imgNote = l.screenshotPath
          ? `<br/>📸 \`${path.relative(process.cwd(), l.screenshotPath)}\``
          : '';
        return `| ${l.stepNo} | \`${l.date} ${l.time}\` | **${l.moduleCode}** | \`${l.selectorId}\` | ${l.progressText}<br/>**Hasil:** ${l.resultText}${imgNote} | ${l.durationMs} ms | **${l.status}** |`;
      })
    ];

    fs.writeFileSync(markdownPath, mdLines.join('\n'), 'utf-8');
    await exportReportToWord(reportData, docxPath);
    return { markdownPath, jsonPath, docxPath };
  }
}

